from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

import asyncio
import os
import re
import logging
from contextlib import suppress
from datetime import datetime, timezone, timedelta, date
from typing import Annotated, Optional, List

import bcrypt
import jwt
from bson import ObjectId
from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends, UploadFile, File, Form
import requests
import uuid
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, ConfigDict, BeforeValidator, field_validator, EmailStr
from pymongo import ASCENDING, DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]
JWT_ALGORITHM = "HS256"
logger = logging.getLogger(__name__)

INDEXES: dict[str, list[IndexModel]] = {
    "users": [IndexModel([("email", ASCENDING)], name="email", unique=True)],
    "login_attempts": [IndexModel([("identifier", ASCENDING)], name="identifier")],
    "enquiries": [IndexModel([("created_at", DESCENDING)], name="created_desc")],
    "visits": [IndexModel([("created_at", DESCENDING)], name="created_desc")],
    "reviews": [IndexModel([("status", ASCENDING), ("created_at", DESCENDING)], name="status_created")],
    "gallery": [IndexModel([("is_deleted", ASCENDING), ("created_at", DESCENDING)], name="deleted_created")],
}

GALLERY_CATEGORIES = ["Office Interiors", "Private Offices", "Workstations", "Meeting Rooms", "Reception", "Cafeteria", "Common Area"]
IMAGE_TYPES = {"image/jpeg": "jpg", "image/png": "png", "image/webp": "webp"}
STORAGE_BASE = (os.environ.get("INTEGRATION_PROXY_URL") or "").strip() or "https://integrations.emergentagent.com"
STORAGE_URL = STORAGE_BASE.rstrip("/") + "/objstore/api/v1/storage"
APP_NAME = "krish-coworks"
_storage_key: Optional[str] = None


def init_storage(force: bool = False) -> str:
    global _storage_key
    if _storage_key and not force:
        return _storage_key
    resp = requests.post(f"{STORAGE_URL}/init", json={"emergent_key": os.environ["EMERGENT_LLM_KEY"]}, timeout=30)
    resp.raise_for_status()
    _storage_key = resp.json()["storage_key"]
    return _storage_key


def _storage_call(method: str, path: str, data: Optional[bytes] = None, content_type: Optional[str] = None) -> requests.Response:
    for attempt in (0, 1):
        headers = {"X-Storage-Key": init_storage(force=attempt == 1)}
        if content_type:
            headers["Content-Type"] = content_type
        resp = requests.request(method, f"{STORAGE_URL}/objects/{path}", headers=headers, data=data, timeout=120)
        if resp.status_code != 404 or attempt == 1:
            resp.raise_for_status()
            return resp
    return resp


def put_object(path: str, data: bytes, content_type: str) -> dict:
    return _storage_call("PUT", path, data, content_type).json()


def get_object(path: str) -> bytes:
    return _storage_call("GET", path).content

SERVICES = ["Private Office", "Dedicated Desk", "Hot Desk", "Virtual Office", "Day Pass", "Meeting Rooms", "Not sure yet"]
MOBILE_RE = re.compile(r"^(\+?91[\s-]?)?[6-9]\d{9}$")


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v) if isinstance(v, ObjectId) else v)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")
    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls.model_validate(doc)

    def to_mongo(self) -> dict:
        data = self.model_dump(by_alias=True, exclude_none=True)
        data.pop("_id", None)
        return data


class ContactBase(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    mobile: str
    email: EmailStr
    service: str
    message: str = Field(default="", max_length=1000)

    @field_validator("name", "message")
    @classmethod
    def strip(cls, v: str) -> str:
        return v.strip()

    @field_validator("mobile")
    @classmethod
    def valid_mobile(cls, v: str) -> str:
        v = v.strip().replace(" ", "")
        if not MOBILE_RE.match(v):
            raise ValueError("Enter a valid 10-digit Indian mobile number")
        return v

    @field_validator("service")
    @classmethod
    def valid_service(cls, v: str) -> str:
        if v not in SERVICES:
            raise ValueError("Select a valid service")
        return v


class EnquiryIn(ContactBase):
    pass


class VisitIn(ContactBase):
    visit_date: date
    visit_time: str = Field(pattern=r"^\d{2}:\d{2}$")
    visitors: int = Field(ge=1, le=20)

    @field_validator("visit_date")
    @classmethod
    def future_date(cls, v: date) -> date:
        if v < datetime.now(timezone.utc).date() - timedelta(days=1):
            raise ValueError("Visit date cannot be in the past")
        return v


class Enquiry(BaseDocument):
    name: str
    mobile: str
    email: str
    service: str
    message: str = ""
    status: str = "new"
    created_at: str


class Visit(Enquiry):
    visit_date: str
    visit_time: str
    visitors: int


class LoginIn(BaseModel):
    email: str
    password: str


class ReviewIn(BaseModel):
    name: str = Field(min_length=2, max_length=60)
    role: str = Field(pattern=r"^(member|visitor)$")
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=10, max_length=600)


class Review(BaseDocument):
    name: str
    role: str
    rating: int
    comment: str
    status: str = "pending"
    created_at: str


class Photo(BaseDocument):
    category: str
    storage_path: str
    content_type: str
    is_deleted: bool = False
    created_at: str


class ChangePasswordIn(BaseModel):
    current_password: str
    new_password: str = Field(min_length=8)


def hash_password(p: str) -> str:
    return bcrypt.hashpw(p.encode(), bcrypt.gensalt()).decode()


def verify_password(p: str, h: str) -> bool:
    return bcrypt.checkpw(p.encode(), h.encode())


def make_token(user_id: str, kind: str, delta: timedelta) -> str:
    payload = {"sub": user_id, "type": kind, "exp": datetime.now(timezone.utc) + delta}
    return jwt.encode(payload, os.environ["JWT_SECRET"], algorithm=JWT_ALGORITHM)


def set_auth_cookies(response: Response, user_id: str) -> None:
    response.set_cookie("access_token", make_token(user_id, "access", timedelta(minutes=15)), httponly=True, secure=True, samesite="none", max_age=900, path="/")
    response.set_cookie("refresh_token", make_token(user_id, "refresh", timedelta(days=7)), httponly=True, secure=True, samesite="none", max_age=604800, path="/")


async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    auth = request.headers.get("Authorization", "")
    if not token and auth.startswith("Bearer "):
        token = auth[7:]
    if not token:
        raise HTTPException(401, "Not authenticated")
    try:
        payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(401, "Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Invalid token")
    if payload.get("type") != "access":
        raise HTTPException(401, "Invalid token type")
    user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
    if not user:
        raise HTTPException(401, "User not found")
    return {"id": str(user["_id"]), "email": user["email"], "name": user.get("name"), "role": user.get("role")}


def admin_only(user: dict = Depends(get_current_user)) -> dict:
    if user.get("role") != "admin":
        raise HTTPException(403, "Admins only")
    return user


def oid(value: str) -> ObjectId:
    if not ObjectId.is_valid(value):
        raise HTTPException(404, "Not found")
    return ObjectId(value)


app = FastAPI()
api = APIRouter(prefix="/api")


@api.get("/")
async def root():
    return {"message": "Krish CoWorks API"}


@api.post("/reviews")
async def create_review(body: ReviewIn):
    data = {**body.model_dump(), "name": body.name.strip(), "comment": body.comment.strip()}
    doc = Review(**data, created_at=datetime.now(timezone.utc).isoformat())
    res = await db.reviews.insert_one(doc.to_mongo())
    return {"ok": True, "id": str(res.inserted_id)}


@api.get("/reviews")
async def list_reviews():
    docs = await db.reviews.find({"status": "approved"}).sort("created_at", -1).to_list(200)
    items = [Review.from_mongo(d).model_dump(exclude={"status"}) for d in docs]
    avg = round(sum(r["rating"] for r in items) / len(items), 1) if items else 0
    return {"items": items, "count": len(items), "average": avg}


@api.get("/admin/reviews", response_model=List[Review], response_model_by_alias=False)
async def admin_reviews(user: dict = Depends(admin_only)):
    docs = await db.reviews.find({"status": {"$ne": "removed"}}).sort("created_at", -1).to_list(500)
    return [Review.from_mongo(d) for d in docs]


@api.patch("/admin/reviews/{review_id}")
async def moderate_review(review_id: str, status: str = Form(..., pattern=r"^(approved|pending|removed)$"), user: dict = Depends(admin_only)):
    res = await db.reviews.update_one({"_id": oid(review_id)}, {"$set": {"status": status}})
    if not res.matched_count:
        raise HTTPException(404, "Review not found")
    return {"ok": True}


@api.get("/gallery")
async def list_gallery():
    docs = await db.gallery.find({"is_deleted": False}).sort("created_at", 1).to_list(500)
    return {"items": [{"id": str(d["_id"]), "category": d["category"]} for d in docs]}


@api.get("/gallery/file/{photo_id}")
async def gallery_file(photo_id: str):
    doc = await db.gallery.find_one({"_id": oid(photo_id), "is_deleted": False})
    if not doc:
        raise HTTPException(404, "Photo not found")
    data = await asyncio.to_thread(get_object, doc["storage_path"])
    return Response(content=data, media_type=doc["content_type"], headers={"Cache-Control": "public, max-age=86400"})


@api.post("/admin/gallery")
async def upload_photo(file: UploadFile = File(...), category: str = Form(...), user: dict = Depends(admin_only)):
    if category not in GALLERY_CATEGORIES:
        raise HTTPException(400, "Choose a valid section")
    ext = IMAGE_TYPES.get(file.content_type or "")
    if not ext:
        raise HTTPException(400, "Only JPG, PNG or WEBP photos are allowed")
    data = await file.read()
    if len(data) > 15 * 1024 * 1024:
        raise HTTPException(400, "Photo is larger than 15 MB")
    result = await asyncio.to_thread(put_object, f"{APP_NAME}/gallery/{uuid.uuid4()}.{ext}", data, file.content_type)
    doc = Photo(category=category, storage_path=result["path"], content_type=file.content_type, created_at=datetime.now(timezone.utc).isoformat())
    res = await db.gallery.insert_one(doc.to_mongo())
    return {"id": str(res.inserted_id), "category": category}


@api.patch("/admin/gallery/{photo_id}")
async def move_photo(photo_id: str, category: str = Form(...), user: dict = Depends(admin_only)):
    if category not in GALLERY_CATEGORIES:
        raise HTTPException(400, "Choose a valid section")
    res = await db.gallery.update_one({"_id": oid(photo_id), "is_deleted": False}, {"$set": {"category": category}})
    if not res.matched_count:
        raise HTTPException(404, "Photo not found")
    return {"ok": True}


@api.delete("/admin/gallery/{photo_id}")
async def remove_photo(photo_id: str, user: dict = Depends(admin_only)):
    res = await db.gallery.update_one({"_id": oid(photo_id)}, {"$set": {"is_deleted": True}})
    if not res.matched_count:
        raise HTTPException(404, "Photo not found")
    return {"ok": True}


@api.post("/auth/change-password")
async def change_password(body: ChangePasswordIn, user: dict = Depends(get_current_user)):
    doc = await db.users.find_one({"_id": ObjectId(user["id"])})
    if not verify_password(body.current_password, doc["password_hash"]):
        raise HTTPException(400, "Current password is incorrect")
    await db.users.update_one({"_id": doc["_id"]}, {"$set": {"password_hash": hash_password(body.new_password)}})
    return {"ok": True}


@api.post("/enquiries")
async def create_enquiry(body: EnquiryIn):
    doc = Enquiry(**body.model_dump(), created_at=datetime.now(timezone.utc).isoformat())
    res = await db.enquiries.insert_one(doc.to_mongo())
    return {"ok": True, "id": str(res.inserted_id)}


@api.post("/visits")
async def create_visit(body: VisitIn):
    data = body.model_dump()
    data["visit_date"] = data["visit_date"].isoformat()
    doc = Visit(**data, created_at=datetime.now(timezone.utc).isoformat())
    res = await db.visits.insert_one(doc.to_mongo())
    return {"ok": True, "id": str(res.inserted_id)}


@api.get("/admin/enquiries", response_model=List[Enquiry], response_model_by_alias=False)
async def list_enquiries(user: dict = Depends(admin_only)):
    docs = await db.enquiries.find().sort("created_at", -1).to_list(500)
    return [Enquiry.from_mongo(d) for d in docs]


@api.get("/admin/visits", response_model=List[Visit], response_model_by_alias=False)
async def list_visits(user: dict = Depends(admin_only)):
    docs = await db.visits.find().sort("created_at", -1).to_list(500)
    return [Visit.from_mongo(d) for d in docs]


@api.post("/auth/login")
async def login(body: LoginIn, request: Request, response: Response):
    email = body.email.strip().lower()
    ident = f"{request.client.host if request.client else 'x'}:{email}"
    attempt = await db.login_attempts.find_one({"identifier": ident})
    now = datetime.now(timezone.utc)
    if attempt and attempt.get("count", 0) >= 5:
        locked_at = datetime.fromisoformat(attempt["last"])
        if now - locked_at < timedelta(minutes=15):
            raise HTTPException(429, "Too many attempts. Try again in 15 minutes.")
        await db.login_attempts.delete_one({"identifier": ident})
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(body.password, user["password_hash"]):
        await db.login_attempts.update_one({"identifier": ident}, {"$inc": {"count": 1}, "$set": {"last": now.isoformat()}}, upsert=True)
        raise HTTPException(401, "Invalid email or password")
    await db.login_attempts.delete_one({"identifier": ident})
    set_auth_cookies(response, str(user["_id"]))
    info = {"id": str(user["_id"]), "email": user["email"], "name": user.get("name"), "role": user.get("role")}
    return {"token": make_token(info["id"], "access", timedelta(hours=8)), "user": info}


@api.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/", secure=True, samesite="none")
    response.delete_cookie("refresh_token", path="/", secure=True, samesite="none")
    return {"ok": True}


@api.get("/auth/me")
async def me(user: dict = Depends(get_current_user)):
    return user


@api.post("/auth/refresh")
async def refresh(request: Request, response: Response):
    token = request.cookies.get("refresh_token")
    if not token:
        raise HTTPException(401, "No refresh token")
    try:
        payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Invalid refresh token")
    if payload.get("type") != "refresh":
        raise HTTPException(401, "Invalid token type")
    set_auth_cookies(response, payload["sub"])
    return {"ok": True}


app.include_router(api)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ['CORS_ORIGINS'].split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')


async def seed_admin() -> None:
    email = os.environ["ADMIN_EMAIL"].lower()
    if await db.users.find_one({"email": email}) is None:
        await db.users.insert_one({"email": email, "password_hash": hash_password(os.environ["ADMIN_PASSWORD"]), "name": "Admin", "role": "admin", "created_at": datetime.now(timezone.utc).isoformat()})


@app.on_event("startup")
async def startup():
    app.state.index_task = asyncio.create_task(ensure_indexes())
    await seed_admin()
    try:
        await asyncio.to_thread(init_storage)
    except Exception as exc:
        logger.error("Storage init failed: %s", exc)


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
