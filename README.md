# Tattvam Knowledge Institute (TKI), Vadodara — Redesigned Educational Platform

Modern, high-performance multi-page redesign for **Tattvam Knowledge Institute (TKI), Vadodara** (`https://www.tkivadodara.com/`).

## File Structure

- `index.html` — Homepage (Hero, Verified Stats, About + Interactive 2004–Present Timeline, Programs, Why Choose Tattvam Bento Grid, Founders, Featured Results, Testimonials Carousel, Gallery Preview, Admission Enquiry)
- `about.html` — About Tattvam (*Tatvamsi*), Interactive History Timeline, Mission, Vision, Beliefs, Values, and Administration
- `programs.html` — Filterable Academic Programs (Std. 8th–10th Guj. Board & CBSE, 11th–12th Physics, JEE/NEET Guidance), 5-Pillar In-Class Model, FAQ Accordion
- `faculty.html` — Founders (Jasbir Sir & Neel Sir) & Associates (Shekhawat Sir & Chintan Sir) with Subject Filtering and Full Profile Modal
- `results.html` — Multi-year Top Rankers (2010–2018), Std. 9 & 10 Subject Highlights, Official Poster Lightbox, Parakh Result Lookup, Testimonials Carousel
- `gallery.html` — Filterable Masonry Gallery with Full-Screen Keyboard/Touch Lightbox
- `exams.html` — Fast Examination & Parakh Assessment Portal with Search/Filter, Hall Ticket & Schedule Modals, and Result Lookup
- `contact.html` — Interactive 4-Branch Switcher (Subhanpura, Diwalipura, Sun-Pharma Road, New Alkapuri), Google Maps Embeds, Click-to-Call, WhatsApp, Contact & Admission Forms
- `assets/css/style.css` — Design tokens (`#0B1535`, `#2563EB`, `#F59E0B`, `#F8FAFC`), typography (`Plus Jakarta Sans` + `Inter`), glassmorphism, masonry layout, accessibility & `prefers-reduced-motion`
- `assets/js/data.js` — Single source of truth containing only verified institutional data & configuration endpoints
- `assets/js/main.js` — ES6+ interactive modules (navigation, mobile drawer, counters, filters, modals, lightbox, carousel, validation)
- `assets/images/` — Authentic institutional logo, faculty portraits, classroom & campus photography, and official Roll of Honour poster downloaded from `tkivadodara.com`

## Backend Integration Guide

Because the legacy backend endpoints (`/admin/api/faculties/`, `/admin/api/admin_staff/`, `/admin/api/testimonials/`, `/admin/api/gallery/`, `/admin/api/exams/`) currently return HTTP 404 on `tkivadodara.com`, this frontend does **not** fabricate submissions or fake exam results.

To connect live backend services in production, edit `window.TKI_DATA.config` inside `assets/js/data.js`:

1. **Admission / Contact Form Endpoint (`enquiryEndpoint`)**:
   - Set `enquiryEndpoint: 'https://your-domain.com/api/enquiries'` (accepting `POST` JSON `{ studentName, parentName, mobile, email, currentClass, schoolName, program, message }`).
   - When `null` (default static mode), validated enquiries provide instant **WhatsApp** (`+91 81560 04843`) and **Email** (`tattvamki@gmail.com`) dispatch buttons.
2. **Parakh Result Lookup Endpoint (`parakhEndpoint`)**:
   - Set `parakhEndpoint: 'https://your-domain.com/api/parakh'` (accepting `GET ?roll=B-xxxx&dob=YYYY-MM-DD` and returning `{ found: boolean, studentName?: string, summary?: string }`).
