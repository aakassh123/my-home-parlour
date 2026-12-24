/* MyHomeParlour Complete Service Catalog & Shared Cart Config */
window.MHP_CONFIG = {
  businessName: 'MyHomeParlour',
  phone: '+919289928673',
  whatsapp: '919289928673',
  email: 'Myhomeparlour1024@gmail.com',
  headOffice: 'Sector 41, Noida, Uttar Pradesh, India',
  cartKey: 'mhp_cart_v1'
};

/* 15 Main Categories matching the homepage grid (every category has a unique image) */
window.MHP_CATEGORIES = [
  { id: 'korean', name: 'KOREAN', image: 'assets/offer-hydraglo.jpg', badge: 'Trending', desc: 'Korean glass-skin facials & gentle Korean waxing.' },
  { id: 'new-launch', name: 'NEW LAUNCH', image: 'assets/service-facial-treatment.jpg', badge: 'New', desc: 'Latest facial kits and seasonal doorstep beauty launches.' },
  { id: 'wedding-offers', name: 'Wedding Offers', image: 'assets/service-pre-bridal.jpg', badge: 'Hot', desc: 'Curated bridal & party glow combos at special prices.' },
  { id: 'packages', name: 'Packages', image: 'assets/offer-female-salon.jpg', badge: 'Save More', desc: 'All-in-one self-care bundles designed for home visits.' },
  { id: 'facials', name: 'Facials', image: 'assets/service-facial-ritual.jpg', badge: 'Popular', desc: 'VLCC, O3+, Lotus, Swiss Beauty, Sara & Blossom facials.' },
  { id: 'cleanup', name: 'Cleanup', image: 'assets/banner-hydraglo.jpg', badge: 'Fresh', desc: 'Quick deep-cleansing facial cleanups for instant glow.' },
  { id: 'bleach-detan', name: 'Bleach & De-Tan', image: 'assets/service-head-spa.jpg', badge: 'Glow', desc: 'Brightening de-tan and gentle face & neck bleach care.' },
  { id: 'waxing', name: 'Waxing', image: 'assets/service-waxing.jpg', badge: 'Best Seller', desc: 'Korean, Honey, BodyCare, RICA & Brazilian waxing types.' },
  { id: 'mani-pedi', name: 'Mani & Pedi', image: 'assets/service-manicure.jpg', badge: 'Loved', desc: 'Manicure, pedicure, combos & nail art rituals at home.' },
  { id: 'hair', name: 'All Hair Services', image: 'assets/service-hair-spa.jpg', badge: 'Hair Care', desc: 'Keratin hair spa, haircut, colouring, highlights & treatments.' },
  { id: 'body-polishing', name: 'Body Polishing', image: 'assets/offer-female-spa.jpg', badge: 'Luxury', desc: 'Crystal and Ayurvedic full-body exfoliation rituals.' },
  { id: 'body-massage', name: 'Body Massage', image: 'assets/service-body-spa.jpg', badge: 'Relax', desc: 'Soothing head, shoulder and full-body aromatherapy spa.' },
  { id: 'makeup', name: 'Make-up', image: 'assets/service-bridal-makeup.jpg', badge: 'Bridal', desc: 'Party, engagement & bridal makeup with hair styling & draping.' },
  { id: 'threading', name: 'Threading', image: 'assets/service-makeup-application.jpg', badge: 'Quick', desc: 'Precise eyebrow, upper lip, forehead, chin & full face threading.' },
  { id: 'customer-product', name: 'With Customer Product', image: 'assets/service-pedicure.jpg', badge: 'Flexible', desc: 'Book our trained beautician using your own skincare products.' }
];

/* Complete Subcategories & Priced Services */
window.MHP_CATALOG = {
  korean: {
    subcategories: [
      { id: 'korean-facial', name: 'Korean Facial' },
      { id: 'korean-wax', name: 'Korean Wax' }
    ],
    items: [
      { id: 'kor-pkg', sub: 'korean-facial', name: 'Korean Facial Package', price: 1949, mrp: 2706, duration: '75–90 min', details: '6-step Korean glass facial with mask, face & neck de-tan/bleach, eyebrows & upper lip threading.', image: 'assets/cards/kor-pkg.jpg' },
      { id: 'kor-swiss', sub: 'korean-facial', name: 'Swiss Beauty Korean Glass Skin Facial - 6 Steps', price: 1200, mrp: 2500, duration: '60 min', details: 'Deep hydration glass-skin glow ritual with rice water & kakadu plum essence.', image: 'assets/cards/kor-swiss.jpg' },
      { id: 'kor-wax-full', sub: 'korean-wax', name: 'Korean Wax - Full Body', price: 1300, mrp: 2599, duration: '75 min', details: 'Painless, gentle 3-step pre/wax/post Korean wax (face, bikini & butt excluded).', image: 'assets/cards/kor-wax-full.jpg' },
      { id: 'kor-wax-combo1', sub: 'korean-wax', name: 'Korean Wax - Full Arms + Full Legs + Under Arms', price: 850, mrp: 1999, duration: '50 min', details: 'Smooth Korean glass finish & hydration for all skin types.', image: 'assets/cards/kor-wax-combo1.jpg' }
    ]
  },
  'new-launch': {
    subcategories: [
      { id: 'new-facials', name: 'New Launch Facials' },
      { id: 'new-offers', name: 'Launch Offers' }
    ],
    items: [
      { id: 'nl-lotus-charcoal', sub: 'new-facials', name: 'Lotus Charcoal Facial - 5 Steps', price: 900, mrp: 1200, duration: '50 min', details: 'Deep pore cleansing, oil control & brightening charcoal glow.', image: 'assets/cards/nl-lotus-charcoal.jpg' },
      { id: 'nl-pina-colada', sub: 'new-facials', name: 'Herbal Tree - Pina Colada Facial - 7 Steps', price: 999, mrp: 1300, duration: '60 min', details: 'Tropical pineapple & coconut milk hydration ritual.', image: 'assets/cards/nl-pina-colada.jpg' },
      { id: 'nl-sara-diamond', sub: 'new-facials', name: 'Sara Diamond Facial - 6 Steps', price: 1200, mrp: 1600, duration: '60 min', details: 'Mega glow & skin brightening diamond facial with peel-off mask.', image: 'assets/cards/nl-sara-diamond.jpg' },
      { id: 'nl-swiss-hydro', sub: 'new-facials', name: 'Swiss Beauty Care Hydro Boost Facial - 6 Steps', price: 1200, mrp: 1800, duration: '60 min', details: 'Plump, dewy hyaluronic hydration boost for tired skin.', image: 'assets/cards/nl-swiss-hydro.jpg' },
      { id: 'nl-swiss-bride', sub: 'new-facials', name: 'Swiss Beauty - Bride & Bright Facial - 6 Steps', price: 1200, mrp: 1600, duration: '65 min', details: 'Pre-event brightening regime with niacinamide & kakadu plum.', image: 'assets/cards/nl-swiss-bride.jpg' },
      { id: 'nl-detan-offer', sub: 'new-offers', name: 'De-Tan (Face & Neck) Intro Offer', price: 199, mrp: 350, duration: '25 min', details: 'Gentle sun-tan removal & instant freshness (confirm eligibility on WhatsApp).', image: 'assets/cards/nl-detan-offer.jpg' },
      { id: 'nl-bleach-offer', sub: 'new-offers', name: 'Bleach (Face & Neck) Intro Offer', price: 199, mrp: 350, duration: '25 min', details: 'Even-tone face & neck bleach with soothing post-care.', image: 'assets/cards/nl-bleach-offer.jpg' }
    ]
  },
  'wedding-offers': {
    subcategories: [
      { id: 'wedding-1', name: 'Wedding Offers' },
      { id: 'facial-offers', name: 'Facial Offers' }
    ],
    items: [
      { id: 'wo-party-glow', sub: 'wedding-1', name: 'Party Glow Package', price: 999, mrp: 1598, duration: '90 min', details: 'Party Glow Facial + Full Arms, Under Arms & Full Leg Honey Wax + Eyebrows & Upper Lip Threading.', image: 'assets/cards/wo-party-glow.jpg' },
      { id: 'wo-all-in-1', sub: 'wedding-1', name: 'ALL IN 1 Package', price: 999, mrp: 1598, duration: '100 min', details: 'Party Glow Facial + Mix Fruit Manicure & Pedicure + Eyebrows & Upper Lip Threading.', image: 'assets/cards/wo-all-in-1.jpg' },
      { id: 'wo-vlcc-pkg', sub: 'facial-offers', name: 'VLCC Facial Package', price: 996, mrp: 1595, duration: '75 min', details: 'VLCC Insta Glow Facial + Full Face & Neck Bleach/De-Tan + Threading (Eyebrows & Upper Lip).', image: 'assets/cards/wo-vlcc-pkg.jpg' },
      { id: 'wo-lotus-wg', sub: 'facial-offers', name: 'Lotus WhiteGlow Package', price: 1090, mrp: 1798, duration: '75 min', details: 'Lotus Whitening & Glow Facial + Full Face & Neck Bleach/De-Tan + Threading.', image: 'assets/cards/wo-lotus-wg.jpg' },
      { id: 'wo-blossom', sub: 'wedding-1', name: 'Blossom Kochhar Bridal Package', price: 1125, mrp: 1545, duration: '85 min', details: '7-Step Blossom Kochhar Bridal Facial + Full Face & Neck Bleach/De-Tan + Threading.', image: 'assets/cards/wo-blossom.jpg' },
      { id: 'wo-sara-apple', sub: 'facial-offers', name: 'SARA Green Apple Package', price: 1175, mrp: 1499, duration: '75 min', details: 'Green Apple Facial + De-Tan/Bleach + Eyebrows, Forehead & Upper Lip Threading.', image: 'assets/cards/wo-sara-apple.jpg' },
      { id: 'wo-lotus-aa', sub: 'facial-offers', name: 'Lotus Anti-Ageing Package', price: 1176, mrp: 1780, duration: '80 min', details: 'Lotus Platinum Anti-Ageing Facial + Full Face & Neck Bleach/De-Tan + Threading.', image: 'assets/cards/wo-lotus-aa.jpg' },
      { id: 'wo-o3-glow', sub: 'wedding-1', name: 'O3+ Glowing Package', price: 1576, mrp: 1876, duration: '85 min', details: '7-Step O3+ Whitening Facial with Mask + Face & Neck De-Tan/Bleach + Threading.', image: 'assets/cards/wo-o3-glow.jpg' }
    ]
  },
  packages: {
    subcategories: [
      { id: 'pkg-combos', name: 'Beauty Combos' },
      { id: 'pkg-mens', name: 'Men’s Combos' }
    ],
    items: [
      { id: 'pkg-party', sub: 'pkg-combos', name: 'Party Glow Package', price: 999, mrp: 1598, duration: '90 min', details: 'Facial + Full Arms/Legs/Under Arms Honey Wax + Threading.', image: 'assets/cards/pkg-party.jpg' },
      { id: 'pkg-allin1', sub: 'pkg-combos', name: 'ALL IN 1 Pampering Package', price: 999, mrp: 1598, duration: '100 min', details: 'Party Glow Facial + Mix Fruit Mani-Pedi + Threading.', image: 'assets/cards/pkg-allin1.jpg' },
      { id: 'pkg-o3', sub: 'pkg-combos', name: 'O3+ Glowing Bridal Prep Package', price: 1576, mrp: 1876, duration: '85 min', details: 'O3+ 7-step facial + De-tan/Bleach + Threading.', image: 'assets/cards/pkg-o3.jpg' },
      { id: 'pkg-men-fresh', sub: 'pkg-mens', name: 'Men’s Grooming & Haircut Combo', price: 599, mrp: 899, duration: '60 min', details: 'Fresh haircut + beard trim + relaxing head & shoulder massage.', image: 'assets/cards/pkg-men-fresh.jpg' },
      { id: 'pkg-men-spa', sub: 'pkg-mens', name: 'Men’s Haircut & Spa Reset', price: 799, mrp: 1199, duration: '75 min', details: 'Men’s haircut + facial clean-up + head & shoulder spa.', image: 'assets/cards/pkg-men-spa.jpg' }
    ]
  },
  facials: {
    subcategories: [
      { id: 'vlcc', name: 'VLCC' },
      { id: 'swiss', name: 'Swiss Beauty' },
      { id: 'o3', name: 'O3+' },
      { id: 'lotus', name: 'Lotus Herbal' },
      { id: 'blossom', name: 'Blossom Kochhar' },
      { id: 'sara', name: 'Sara' },
      { id: 'mask', name: 'Face Mask' },
      { id: 'scrub', name: 'Scrub' }
    ],
    items: [
      { id: 'fac-vlcc-insta', sub: 'vlcc', name: 'VLCC Insta Glow Facial', price: 720, mrp: 1100, duration: '45 min', details: 'Instant glow, deep cleansing, hydration boost & improved skin texture.', image: 'assets/cards/fac-vlcc-insta.jpg' },
      { id: 'fac-vlcc-tight', sub: 'vlcc', name: 'VLCC Skin Tightening Facial', price: 720, mrp: 900, duration: '45 min', details: 'Anti-ageing rejuvenation to tighten pores and soften fine lines.', image: 'assets/cards/fac-vlcc-tight.jpg' },
      { id: 'fac-swiss-glass', sub: 'swiss', name: 'Swiss Beauty Korean Glass Skin Facial', price: 1200, mrp: 2500, duration: '60 min', details: '6-step luminous glass-skin hydration treatment.', image: 'assets/cards/fac-swiss-glass.jpg' },
      { id: 'fac-swiss-hydro', sub: 'swiss', name: 'Swiss Beauty Hydro Boost Facial', price: 1200, mrp: 1800, duration: '60 min', details: 'Plumping 6-step hyaluronic moisture ritual.', image: 'assets/cards/fac-swiss-hydro.jpg' },
      { id: 'fac-o3-glow', sub: 'o3', name: 'O3+ Whitening & Brightening Facial', price: 1576, mrp: 1876, duration: '75 min', details: 'Premium 7-step bridal-ready glow facial with mask.', image: 'assets/cards/fac-o3-glow.jpg' },
      { id: 'fac-lotus-charcoal', sub: 'lotus', name: 'Lotus Charcoal Facial - 5 Steps', price: 900, mrp: 1200, duration: '50 min', details: 'Activated charcoal purifying & oil-control facial.', image: 'assets/cards/fac-lotus-charcoal.jpg' },
      { id: 'fac-lotus-wg', sub: 'lotus', name: 'Lotus WhiteGlow Facial Package', price: 1090, mrp: 1798, duration: '65 min', details: 'Radiant brightening facial with neck & face care.', image: 'assets/cards/fac-lotus-wg.jpg' },
      { id: 'fac-blossom-bridal', sub: 'blossom', name: 'Blossom Kochhar Bridal Facial', price: 1125, mrp: 1545, duration: '75 min', details: 'Aroma-infused 7-step natural glow facial.', image: 'assets/cards/fac-blossom-bridal.jpg' },
      { id: 'fac-sara-diamond', sub: 'sara', name: 'Sara Diamond Facial - 6 Steps', price: 1200, mrp: 1600, duration: '60 min', details: 'Diamond luminosity facial with soothing peel-off mask.', image: 'assets/cards/fac-sara-diamond.jpg' },
      { id: 'fac-sara-apple', sub: 'sara', name: 'Sara Green Apple Facial', price: 1175, mrp: 1499, duration: '60 min', details: 'Refreshing antioxidant fruit facial for dull skin.', image: 'assets/cards/fac-sara-apple.jpg' },
      { id: 'fac-mask-hyd', sub: 'mask', name: 'Hydrating Glow Face Mask', price: 299, mrp: 450, duration: '25 min', details: 'Quick cooling & nourishing sheet/cream mask add-on.', image: 'assets/cards/fac-mask-hyd.jpg' },
      { id: 'fac-scrub-gentle', sub: 'scrub', name: 'Gentle Face Exfoliation & Scrub', price: 249, mrp: 399, duration: '20 min', details: 'Removes dead skin cells and blackheads gently.', image: 'assets/cards/fac-scrub-gentle.jpg' }
    ]
  },
  cleanup: {
    subcategories: [
      { id: 'cleanup-all', name: 'Face Cleanups' }
    ],
    items: [
      { id: 'cln-fruit', sub: 'cleanup-all', name: 'Fruit Fresh Cleanup', price: 399, mrp: 599, duration: '30 min', details: 'Cleansing, gentle scrub, blackhead care & cooling pack.', image: 'assets/cards/cln-fruit.jpg' },
      { id: 'cln-vlcc', sub: 'cleanup-all', name: 'VLCC Glow Cleanup', price: 499, mrp: 750, duration: '35 min', details: 'Deep pore cleansing for a fresh, oil-free look.', image: 'assets/cards/cln-vlcc.jpg' },
      { id: 'cln-o3', sub: 'cleanup-all', name: 'O3+ Express Brightening Cleanup', price: 799, mrp: 1100, duration: '40 min', details: 'Quick pre-party radiance cleanup for instant brightness.', image: 'assets/cards/cln-o3.jpg' }
    ]
  },
  'bleach-detan': {
    subcategories: [
      { id: 'detan', name: 'De-Tan' },
      { id: 'bleach', name: 'Bleach' }
    ],
    items: [
      { id: 'dt-face', sub: 'detan', name: 'Face & Neck De-Tan Pack', price: 299, mrp: 450, duration: '25 min', details: 'Removes stubborn sun tan & restores natural glow.', image: 'assets/cards/dt-face.jpg' },
      { id: 'dt-arms', sub: 'detan', name: 'Full Arms De-Tan', price: 349, mrp: 499, duration: '25 min', details: 'Even-tones tanned arms with soothing botanicals.', image: 'assets/cards/dt-arms.jpg' },
      { id: 'bl-face', sub: 'bleach', name: 'Oxy Glow Bleach - Face & Neck', price: 249, mrp: 399, duration: '20 min', details: 'Gentle oxygen bleach for brighter, refreshed skin.', image: 'assets/cards/bl-face.jpg' },
      { id: 'bl-full', sub: 'bleach', name: 'Full Back & Front Bleach', price: 399, mrp: 599, duration: '30 min', details: 'Ideal before blouse & festive outfits.', image: 'assets/cards/bl-full.jpg' }
    ]
  },
  waxing: {
    subcategories: [
      { id: 'korean-wax', name: 'Korean Wax' },
      { id: 'honey-wax', name: 'Honey Waxing' },
      { id: 'bodycare-wax', name: 'BodyCare Waxing' },
      { id: 'rica-wax', name: 'RICA' },
      { id: 'rica-brazilian', name: 'Rica Brazilian Waxing' }
    ],
    items: [
      { id: 'kw-full-body', sub: 'korean-wax', name: 'Korean Wax - Full Body', price: 1300, mrp: 2599, duration: '75 min', details: '3-step gentle pre/wax/post. Face, bikini & butt excluded.', image: 'assets/cards/kw-full-body.jpg' },
      { id: 'kw-fa-fl-ua', sub: 'korean-wax', name: 'Korean Wax - Full Arms + Full Legs + Under Arms', price: 850, mrp: 1999, duration: '50 min', details: 'Painless, glass-skin finish for all skin types.', image: 'assets/cards/kw-fa-fl-ua.jpg' },
      { id: 'kw-fa-hl-ua', sub: 'korean-wax', name: 'Korean Wax - Full Arms + Half Legs + Under Arms', price: 750, mrp: 1100, duration: '45 min', details: 'Hydrating 3-step Korean wax combo.', image: 'assets/cards/kw-fa-hl-ua.jpg' },
      { id: 'kw-fa-ua', sub: 'korean-wax', name: 'Korean Wax - Full Arms With Under Arms', price: 650, mrp: 1199, duration: '35 min', details: 'Gentle hair removal with smooth hydration.', image: 'assets/cards/kw-fa-ua.jpg' },
      { id: 'kw-fa-only', sub: 'korean-wax', name: 'Korean Wax - Full Arms (Without Under Arms)', price: 600, mrp: 1049, duration: '30 min', details: 'Smooth finish without irritation.', image: 'assets/cards/kw-fa-only.jpg' },
      { id: 'kw-ua', sub: 'korean-wax', name: 'Korean Wax - Under Arms', price: 150, mrp: 699, duration: '15 min', details: 'Quick painless under-arm Korean waxing.', image: 'assets/cards/kw-ua.jpg' },
      { id: 'kw-fl', sub: 'korean-wax', name: 'Korean Wax - Full Legs', price: 650, mrp: 1199, duration: '35 min', details: 'Half legs option also available at ₹550.', image: 'assets/cards/kw-fl.jpg' },
      { id: 'kw-fb', sub: 'korean-wax', name: 'Korean Wax - Full Back', price: 650, mrp: 1099, duration: '30 min', details: 'Half back option also available at ₹550.', image: 'assets/cards/kw-fb.jpg' },
      { id: 'hw-combo', sub: 'honey-wax', name: 'Honey Wax - Full Arms + Full Legs + Under Arms', price: 499, mrp: 799, duration: '45 min', details: 'Classic warm honey wax with disposable strips.', image: 'assets/cards/hw-combo.jpg' },
      { id: 'hw-fa-ua', sub: 'honey-wax', name: 'Honey Wax - Full Arms & Under Arms', price: 249, mrp: 399, duration: '25 min', details: 'Gentle everyday hair removal at home.', image: 'assets/cards/hw-fa-ua.jpg' },
      { id: 'bc-combo', sub: 'bodycare-wax', name: 'BodyCare Wax - Full Arms + Full Legs + Under Arms', price: 649, mrp: 999, duration: '45 min', details: 'Low-pain creamy wax suited for sensitive skin.', image: 'assets/cards/bc-combo.jpg' },
      { id: 'rica-combo', sub: 'rica-wax', name: 'RICA White Chocolate - Full Arms + Full Legs + UA', price: 999, mrp: 1499, duration: '50 min', details: 'Liposoluble Italian RICA wax for softer regrowth.', image: 'assets/cards/rica-combo.jpg' },
      { id: 'rica-fa-ua', sub: 'rica-wax', name: 'RICA Wax - Full Arms & Under Arms', price: 549, mrp: 849, duration: '30 min', details: 'Premium smooth waxing with post-wax oil.', image: 'assets/cards/rica-fa-ua.jpg' },
      { id: 'rica-braz', sub: 'rica-brazilian', name: 'RICA Peel-Off Brazilian Bikini Wax', price: 999, mrp: 1499, duration: '35 min', details: 'Hygienic stripless RICA hard wax by trained female pro.', image: 'assets/cards/rica-braz.jpg' }
    ]
  },
  'mani-pedi': {
    subcategories: [
      { id: 'mp-combo', name: 'Mani-Pedi Combo' },
      { id: 'pedicure', name: 'Pedicure' },
      { id: 'manicure', name: 'Manicure' },
      { id: 'nail-art', name: 'Nail Art' }
    ],
    items: [
      { id: 'mp-naari', sub: 'mp-combo', name: 'Naari Mix Fruit Pedicure & Manicure', price: 599, mrp: 799, duration: '65 min', details: 'Refreshing fruit scrub, soak, massage & nail shaping. With Oxy Bleach: ₹999.', image: 'assets/cards/mp-naari.jpg' },
      { id: 'mp-vedic', sub: 'mp-combo', name: 'Vedic Valley - Manicure & Pedicure', price: 900, mrp: 1000, duration: '70 min', details: 'Ayurvedic botanical mani-pedi combo. With Bleach: ₹1299.', image: 'assets/cards/mp-vedic.jpg' },
      { id: 'mp-lotus', sub: 'mp-combo', name: 'Lotus Spa Crystal Manicure & Pedicure', price: 1200, mrp: 1800, duration: '80 min', details: 'Luxury crystal salt soak, scrub, mask & massage.', image: 'assets/cards/mp-lotus.jpg' },
      { id: 'pedi-classic', sub: 'pedicure', name: 'Classic Relaxing Pedicure', price: 399, mrp: 599, duration: '40 min', details: 'Warm foot soak, heel scrub, cuticle care & polish.', image: 'assets/cards/pedi-classic.jpg' },
      { id: 'mani-classic', sub: 'manicure', name: 'Classic Nourishing Manicure', price: 299, mrp: 450, duration: '35 min', details: 'Shape, cuticle tidy, hand massage & glossy polish.', image: 'assets/cards/mani-classic.jpg' },
      { id: 'nail-art-basic', sub: 'nail-art', name: 'Gel Polish & Minimal Nail Art', price: 499, mrp: 799, duration: '40 min', details: 'Long-lasting gel colour or subtle festive nail art.', image: 'assets/cards/nail-art-basic.jpg' }
    ]
  },
  hair: {
    subcategories: [
      { id: 'hair-spa', name: 'Hair SPA' },
      { id: 'hair-cut', name: 'Hair Cut' },
      { id: 'hair-split', name: 'Hair-Splitting' },
      { id: 'hair-colour', name: 'Hair Colouring' },
      { id: 'henna', name: 'Henna Colouring' },
      { id: 'highlights', name: 'Hair Highlights' },
      { id: 'treatments', name: 'Hair Treatments' }
    ],
    items: [
      { id: 'hr-keratin-s', sub: 'hair-spa', name: 'Keratin Hair SPA - Small Length', price: 500, mrp: 700, duration: '45 min', details: 'Deep frizz control & glossy keratin nourishment.', image: 'assets/cards/hr-keratin-s.jpg' },
      { id: 'hr-keratin-m', sub: 'hair-spa', name: 'Keratin Hair SPA - Medium Length', price: 600, mrp: 850, duration: '55 min', details: 'Repairs dryness & restores smooth shine.', image: 'assets/cards/hr-keratin-m.jpg' },
      { id: 'hr-keratin-l', sub: 'hair-spa', name: 'Keratin Hair SPA - Large Length', price: 700, mrp: 999, duration: '65 min', details: 'Full-length salon keratin spa with steam.', image: 'assets/cards/hr-keratin-l.jpg' },
      { id: 'hr-cut-w', sub: 'hair-cut', name: 'Women’s Haircut & Blowdry', price: 399, mrp: 599, duration: '40 min', details: 'Layers, feather, U/V cut or trim at home.', image: 'assets/cards/hr-cut-w.jpg' },
      { id: 'hr-cut-m', sub: 'hair-cut', name: 'Men’s Haircut & Styling', price: 249, mrp: 399, duration: '30 min', details: 'Classic or trendy haircut in your comfort zone.', image: 'assets/cards/hr-cut-m.jpg' },
      { id: 'hr-split', sub: 'hair-split', name: 'Split-Ends Trimming', price: 299, mrp: 450, duration: '25 min', details: 'Clean removal of damaged split ends keeping length.', image: 'assets/cards/hr-split.jpg' },
      { id: 'hr-colour', sub: 'hair-colour', name: 'Global Hair Colour / Root Touch-Up', price: 699, mrp: 999, duration: '60 min', details: 'Application & finish (shade confirmed on WhatsApp).', image: 'assets/cards/hr-colour.jpg' },
      { id: 'hr-henna', sub: 'henna', name: 'Natural Henna Hair Colouring', price: 399, mrp: 599, duration: '45 min', details: 'Even herbal henna application for glossy hair.', image: 'assets/cards/hr-henna.jpg' },
      { id: 'hr-highlights', sub: 'highlights', name: 'Hair Highlights (Consultation)', price: 1499, mrp: 2199, duration: '90 min', details: 'Subtle streaks or global highlights planned by length.', image: 'assets/cards/hr-highlights.jpg' },
      { id: 'hr-treat', sub: 'treatments', name: 'Anti-Dandruff / Smoothening Consultation', price: 799, mrp: 1199, duration: '60 min', details: 'Targeted scalp detox & deep conditioning ritual.', image: 'assets/cards/hr-treat.jpg' }
    ]
  },
  'body-polishing': {
    subcategories: [
      { id: 'bp-all', name: 'Body Polishing' }
    ],
    items: [
      { id: 'bp-lotus', sub: 'bp-all', name: 'Lotus SPA Crystal - Body Polishing', price: 1799, mrp: 2499, duration: '75 min', details: 'Exfoliates dead skin, detoxifies & brightens for smooth radiant skin.', image: 'assets/cards/bp-lotus.jpg' },
      { id: 'bp-naari', sub: 'bp-all', name: 'Naari - Ayurveda Body Polishing', price: 1099, mrp: 1499, duration: '65 min', details: 'Herbal Ayurvedic actives gently buff away dullness.', image: 'assets/cards/bp-naari.jpg' }
    ]
  },
  'body-massage': {
    subcategories: [
      { id: 'bm-female', name: 'Female Spa' },
      { id: 'bm-male', name: 'Male Spa' }
    ],
    items: [
      { id: 'bm-full', sub: 'bm-female', name: 'Relaxing Full Body Aromatherapy Massage', price: 999, mrp: 1499, duration: '60 min', details: 'Warm essential oils & calming pressure relief at home.', image: 'assets/cards/bm-full.jpg' },
      { id: 'bm-head', sub: 'bm-female', name: 'Head, Neck & Shoulder Reset', price: 399, mrp: 599, duration: '30 min', details: 'Quick stress-relieving massage for instant calm.', image: 'assets/cards/bm-head.jpg' },
      { id: 'bm-men-spa', sub: 'bm-male', name: 'Men’s Head & Body Spa Care', price: 899, mrp: 1299, duration: '60 min', details: 'Deep relaxation ritual by trained male therapist.', image: 'assets/cards/bm-men-spa.jpg' }
    ]
  },
  makeup: {
    subcategories: [
      { id: 'party', name: 'Party Makeup' },
      { id: 'engagement', name: 'Engagement Makeup' },
      { id: 'bridal', name: 'Bridal Makeup' },
      { id: 'eyelashes', name: 'Eyelashes' },
      { id: 'hair-styling', name: 'Hair Styling' }
    ],
    items: [
      { id: 'mk-party', sub: 'party', name: 'Party Makeup (MAC HD / Kryolan)', price: 2499, mrp: 4000, duration: '90 min', details: 'Includes HD makeup, normal curl/straight/bun hairdo & dress draping.', image: 'assets/cards/mk-party.jpg' },
      { id: 'mk-engage', sub: 'engagement', name: 'Engagement Makeup Package', price: 4999, mrp: 7500, duration: '120 min', details: 'Long-lasting soft glam makeup, hairstyle & draping.', image: 'assets/cards/mk-engage.jpg' },
      { id: 'mk-bridal', sub: 'bridal', name: 'Complete Bridal Makeup (HD)', price: 9999, mrp: 14999, duration: '180 min', details: 'Signature bridal HD makeup, lashes, hair styling & dupatta draping.', image: 'assets/cards/mk-bridal.jpg' },
      { id: 'mk-lashes', sub: 'eyelashes', name: 'False Eyelashes Application', price: 299, mrp: 499, duration: '15 min', details: 'Natural or volume lash add-on for any event.', image: 'assets/cards/mk-lashes.jpg' },
      { id: 'mk-hairstyle', sub: 'hair-styling', name: 'Event Hair Styling (Curls / Bun / Straight)', price: 699, mrp: 999, duration: '45 min', details: 'Flawless party or festive hairstyle at home.', image: 'assets/cards/mk-hairstyle.jpg' }
    ]
  },
  threading: {
    subcategories: [
      { id: 'thr-all', name: 'Threading' }
    ],
    items: [
      { id: 'thr-brow', sub: 'thr-all', name: 'Threading - Eyebrows', price: 25, mrp: 25, duration: '10 min', details: 'No chemicals, accurate shaping & less pain.', image: 'assets/cards/thr-brow.jpg' },
      { id: 'thr-lip', sub: 'thr-all', name: 'Threading - Upper Lip', price: 20, mrp: 25, duration: '5 min', details: 'Quick, gentle & smooth finish.', image: 'assets/cards/thr-lip.jpg' },
      { id: 'thr-forehead', sub: 'thr-all', name: 'Threading - Forehead', price: 30, mrp: 30, duration: '10 min', details: 'Clean forehead shaping with minimal discomfort.', image: 'assets/cards/thr-forehead.jpg' },
      { id: 'thr-chin', sub: 'thr-all', name: 'Threading - Chin', price: 25, mrp: 25, duration: '5 min', details: 'Precise, hygienic chin threading.', image: 'assets/cards/thr-chin.jpg' },
      { id: 'thr-face', sub: 'thr-all', name: 'Threading - Full Face', price: 99, mrp: 99, duration: '20 min', details: 'Complete eyebrow, lip, forehead, chin & cheeks.', image: 'assets/cards/thr-face.jpg' },
      { id: 'thr-side', sub: 'thr-all', name: 'Threading - Side Locks', price: 30, mrp: 30, duration: '10 min', details: 'Clean side-lock shaping for a neat look.', image: 'assets/cards/thr-side.jpg' }
    ]
  },
  'customer-product': {
    subcategories: [
      { id: 'cp-facial', name: 'Facial Application' },
      { id: 'cp-mani', name: 'Mani-Pedi Application' },
      { id: 'cp-makeup', name: 'Make-up' },
      { id: 'cp-honey', name: 'Honey Wax Application' },
      { id: 'cp-rica', name: 'Rica Wax Application' }
    ],
    items: [
      { id: 'cp-fac-4', sub: 'cp-facial', name: 'Facial Application - 4 Step (Your Product)', price: 300, mrp: 500, duration: '35 min', details: 'Products provided by customer. Beautician brings disposables & tools.', image: 'assets/cards/cp-fac-4.jpg' },
      { id: 'cp-fac-6', sub: 'cp-facial', name: 'Facial Application - 6 to 7 Step (Your Product)', price: 500, mrp: 800, duration: '50 min', details: 'Professional massage & step-by-step application with your kit.', image: 'assets/cards/cp-fac-6.jpg' },
      { id: 'cp-fac-8', sub: 'cp-facial', name: 'Facial Application - 8 to 9 Step (Your Product)', price: 800, mrp: 1200, duration: '65 min', details: 'Deluxe multi-step application using your own skincare kit.', image: 'assets/cards/cp-fac-8.jpg' },
      { id: 'cp-bleach', sub: 'cp-facial', name: 'Bleach/De-Tan Application - Face & Neck', price: 100, mrp: 200, duration: '20 min', details: 'Quick hygienic application using customer product.', image: 'assets/cards/cp-bleach.jpg' },
      { id: 'cp-hairspa', sub: 'cp-facial', name: 'Hair Spa Application - Any Length', price: 400, mrp: 500, duration: '45 min', details: 'Even application & scalp massage with your own cream.', image: 'assets/cards/cp-hairspa.jpg' },
      { id: 'cp-mani-app', sub: 'cp-mani', name: 'Mani-Pedi Application (Your Product)', price: 349, mrp: 499, duration: '50 min', details: 'Expert nail & foot ritual using your products.', image: 'assets/cards/cp-mani-app.jpg' },
      { id: 'cp-mk-app', sub: 'cp-makeup', name: 'Makeup Application (Your Product)', price: 999, mrp: 1500, duration: '60 min', details: 'Pro application with your own makeup kit.', image: 'assets/cards/cp-mk-app.jpg' },
      { id: 'cp-hw-app', sub: 'cp-honey', name: 'Honey Wax Application (Your Product)', price: 249, mrp: 399, duration: '35 min', details: 'Hygienic waxing service using your honey wax tin.', image: 'assets/cards/cp-hw-app.jpg' },
      { id: 'cp-rw-app', sub: 'cp-rica', name: 'RICA Wax Application (Your Product)', price: 349, mrp: 549, duration: '35 min', details: 'Pro RICA waxing using your own cartridge/tin.', image: 'assets/cards/cp-rw-app.jpg' }
    ]
  }
};
