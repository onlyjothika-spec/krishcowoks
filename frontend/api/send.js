const LABELS = {
  name: "Name", mobile: "Mobile", email: "Email", service: "Service",
  visit_date: "Visit Date", visit_time: "Visit Time", visitors: "Visitors", message: "Message",
};

const wa = (n) => (n.startsWith("whatsapp:") ? n : "whatsapp:" + n.replace(/\s/g, ""));

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ detail: "Only POST allowed" });

  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM;
  const to = process.env.OWNER_WHATSAPP_TO;
  if (!sid || !token || !from || !to) {
    return res.status(500).json({ detail: "Online submissions are not set up yet. Please call or WhatsApp us." });
  }

  const data = req.body || {};
  const title = data.type === "/visits" ? "New Visit Request" : "New Enquiry";
  const lines = Object.keys(LABELS)
    .filter((k) => data[k] != null && String(data[k]).trim() !== "")
    .map((k) => LABELS[k] + ": " + String(data[k]).trim().slice(0, 1500));
  const body = "" + title + " - Krish CoWorks\n\n" + lines.join("\n");

  const url = "https://api.twilio.com/2010-04-01/Accounts/" + sid + "/Messages.json";
  const auth = "Basic " + Buffer.from(sid + ":" + token).toString("base64");

  const r = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: auth,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ From: wa(from), To: wa(to), Body: body }),
  });

  if (!r.ok) {
    console.error("Twilio error:", await r.text());
    return res.status(502).json({ detail: "Could not send right now. Please call or WhatsApp us." });
  }
  return res.status(200).json({ ok: true });
}
