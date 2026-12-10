# Tattvam Knowledge Institute (TKI), Vadodara — Redesigned Educational Platform

Modern, high-performance multi-page redesign for **Tattvam Knowledge Institute (TKI), Vadodara** (`https://www.tkivadodara.com/`).

## File Structure

- `index.html` — Homepage (Hero, Verified Stats, About + Interactive 2004–Present Timeline, Programs, Why Choose Tattvam Bento Grid, Founders, Featured Results, Testimonials Carousel, Gallery Preview, Admission Enquiry)
- `about.html` — About Tattvam (*Tatvamsi*), Interactive History Timeline, Mission, Vision, Beliefs, Values, and Administration
- `programs.html` — Filterable Academic Programs (Std. 8th–10th Guj. Board & CBSE, 11th–12th Physics, JEE/NEET Guidance), in-class practices and academic support process, FAQ Accordion
- `faculty.html` — Founders (Jasbir Sir & Neel Sir) & Associates (Shekhawat Sir & Chintan Sir) with Subject Filtering and Full Profile Modal
- `results.html` — Searchable Tattvam toppers and exam results (2010–2026), Parakh Result Lookup, Testimonials Carousel
- `gallery.html` — Filterable Masonry Gallery with Full-Screen Keyboard/Touch Lightbox
- `exams.html` — Fast Examination & Parakh Assessment Portal with Search/Filter, Hall Ticket & Schedule Modals, and Result Lookup
- `contact.html` — Interactive 4-Center Switcher (Diwalipura, Samta / Subhanpura, Panchvati Circle, Priya Takies Cross Road), Google Maps Embeds, Click-to-Call, WhatsApp, Contact & Admission Forms
- `assets/css/style.css` — Terracotta, orange, and warm-white design tokens, typography (`Plus Jakarta Sans` + `Inter`), glassmorphism, masonry layout, accessibility & `prefers-reduced-motion`
- `assets/js/data.js` — Single source of truth containing only verified institutional data & configuration endpoints
- `assets/js/toppers.js` — Searchable student topper and exam score records
- `assets/js/main.js` — ES6+ interactive modules (navigation, mobile drawer, counters, filters, modals, lightbox, carousel, validation)
- `assets/images/` — Institute logo, faculty and classroom photography, Roll of Honour poster, and results imagery

## Backend Integration Guide

Because the legacy backend endpoints (`/admin/api/faculties/`, `/admin/api/admin_staff/`, `/admin/api/testimonials/`, `/admin/api/gallery/`, `/admin/api/exams/`) currently return HTTP 404 on `tkivadodara.com`, this frontend does **not** fabricate submissions or fake exam results.

To connect live backend services in production, edit `window.TKI_DATA.config` inside `assets/js/data.js`:

1. **Admission & Contact Forms**: Validated submissions redirect to a prefilled WhatsApp chat (`+91 81560 04843`).
2. **Parakh Result Lookup Endpoint (`parakhEndpoint`)**:
   - Set `parakhEndpoint: 'https://your-domain.com/api/parakh'` (accepting `GET ?roll=B-xxxx&dob=YYYY-MM-DD` and returning `{ found: boolean, studentName?: string, summary?: string }`).
