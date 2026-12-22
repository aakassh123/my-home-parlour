# MyHomeParlour — website demonstration

A responsive single-page website for MyHomeParlour, a premium at-home beauty and salon service brand. It is a static site and does not connect to a live booking system.

The visual theme uses MyHomeParlour's dark pink (#E60063), deep magenta (#A50050), light pink (#FCE4EF), very light pink (#FFF5F9), white and dark charcoal palette, with minimal champagne-gold accents. Playfair Display and Poppins, a full-height video hero, editorial section typography, carefully spaced service cards and restrained motion carry the same visual identity throughout the page.

## Open it

Open `index.html` in a current browser, or serve the folder locally with `python -m http.server 8000` and visit `http://localhost:8000`. A local server is recommended for reliable video playback. No build tools are required.

## Included interactions

- Responsive Home, Services, About Us, Gallery, Career, and Contact Us navigation
- At-home beauty hero, service filters, service cards, and a one-at-a-time animated service showcase
- About, benefits, four-step booking guide, gallery, reviews placeholder, contact, and careers sections
- Appointment request preview with service, date, preferred time, customer details, address, and PIN validation
- Preview-only booking: no personal details are transmitted and no slot is reserved
- Verified customer reviews, business contact details, job listings, and application/contact endpoints are intentionally not fabricated; their forms remain unavailable until configured
- Expandable FAQs, responsive mobile navigation, and reduced-motion support

Service cards and the gallery use individually named image crops with descriptive alt text; the crops are derived from `assets/service-sprite.png`. The favicon is a square crop of the official logo emblem. `robots.txt`, `sitemap.xml`, and canonical metadata target `https://myhomeparlour.com/`; update these if the production domain changes. The full-bleed hero video shows the woman’s makeup first, followed by the man’s, and loops muted for 38 seconds at the source’s native 1346×752 resolution. Reduced-motion preferences show the still poster instead. Google Fonts are loaded from the internet; system fonts are used if they are unavailable.
