# Krish CoWorks – PRD

## Original problem statement
Build a landing page: KRISH COWORKS – PREMIUM COWORKING SPACE WEBSITE (Ambattur, Chennai). Tagline WORK • CONNECT • GROW, message "Your Space. Your Growth." Sticky header, hero (inspired by reference image 2), 6 workspaces, Why Choose, 6 amenities, 7-category gallery with lightbox, About, FAQ accordion, Contact (details + enquiry form), Book a Visit form, footer. Navy #101B35 / Gold #C8A45D, Playfair Display + Poppins. Use official gold & black logo. No invented prices/facts. Later: "itha web site ennaku google potanum live la kamikaum ellarukum" (wants it on Google & live), then "enaku paliya web site ehh kudu" + old site link https://krish-ambattur--14wfpyft.preview.emergentagent.com/

## Architecture
- React (CRA) + Tailwind + framer-motion + lenis; FastAPI + MongoDB
- Routes: `/` landing, `/admin` (JWT cookie auth, seeded admin)
- API: POST /api/enquiries, POST /api/visits (public); GET /api/admin/enquiries, /api/admin/visits (admin); /api/auth/login|logout|me|refresh
- SEO: static head meta/OG/Twitter, LocalBusiness + FAQPage JSON-LD, noscript fallback, robots.txt, llms.txt (no canonical/sitemap until production domain known)

## Implemented (2026-12-03)
- Full landing page, all sections, masked hero reveal, parallax + 3D tilt hero, slow marquee, lightbox w/ prev/next/keys, FAQ accordion, back-to-top
- Validated enquiry + visit request forms saved to DB; admin dashboard lists them
- Official logo + real contact details (phone, WhatsApp, email, address, map, hours) taken from user's old site

## Backlog
- P0: Deploy + turn on search engine crawling; add canonical + sitemap.xml once live domain known; Google Search Console
- P1: Email/WhatsApp alert on new submissions; real photos of the space; social links
- P2: Privacy/Terms pages; status updates for visit requests in admin
