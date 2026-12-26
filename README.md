# MyHomeParlour — Salon & Beauty Services at Home

Production static website for **MyHomeParlour** (`https://www.myhomeparlour.com/`), offering hygienic at-home salon, beauty parlour, bridal, spa, mehendi, and men's grooming services across India — with priority focus on **Lucknow, Delhi, Noida, and Gorakhpur**.

## Verified Business Details

- **Brand:** MyHomeParlour
- **Live Domain:** `https://www.myhomeparlour.com/`
- **Phone / WhatsApp:** `+91 92899 28673`
- **Email:** `Myhomeparlour1024@gmail.com`
- **Head Office:** Sector 41, Noida, Uttar Pradesh, India

## Site Architecture

| Path | Purpose |
| --- | --- |
| `index.html` | Main homepage with cinematic hero video, services matrix, about video, gallery, Pan-India coverage, reviews preview carousel, FAQs, contact, career WhatsApp form |
| `services.html` | Complete catalog of 98+ priced services across 15 categories & subcategories with live search and WhatsApp cart |
| `offers.html` | VIP banners & 13 curated facial/mega combo packages with details modal and cart checkout |
| `lucknow/index.html` | Dedicated SEO landing page for Lucknow, Uttar Pradesh |
| `delhi/index.html` | Dedicated SEO landing page for Delhi |
| `noida/index.html` | Dedicated SEO landing page for Noida (Head Office city) |
| `gorakhpur/index.html` | Dedicated SEO landing page for Gorakhpur, Uttar Pradesh |
| `404.html` | Branded custom 404 page (`noindex, follow`) |
| `catalog-data.js` | Shared config, 15 category metadata entries, and 98 priced services |
| `cart-ui.js` | Shared `localStorage` cart drawer with direct WhatsApp order checkout |
| `sitemap.xml` / `robots.txt` | XML sitemap (7 canonical URLs) & crawler instructions |
| `site.webmanifest` | Web app manifest & icons |
| `vercel.json` | Security & long-term static asset caching headers for Vercel |

## Local Preview

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser. No build step is required.
