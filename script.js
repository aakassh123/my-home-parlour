const serviceImageSources = [
  'assets/service-facial-ritual.jpg',
  'assets/service-manicure.jpg',
  'assets/service-pedicure.jpg',
  'assets/service-head-spa.jpg',
  'assets/service-hair-spa.jpg',
  'assets/service-haircut-style.jpg',
  'assets/service-mens-grooming.jpg',
  'assets/service-makeup-application.jpg',
  'assets/service-bridal-makeup.jpg',
  'assets/service-facial-treatment.jpg',
  'assets/service-hair-styling.jpg',
  'assets/service-mens-haircut.jpg',
  'assets/service-mehendi.jpg',
  'assets/service-waxing.jpg',
  'assets/service-mens-spa.jpg',
  'assets/service-pre-bridal.jpg',
  'assets/service-body-spa.jpg'
];

const services = [
  { name: 'Facial ritual', category: 'beauty', label: 'A LITTLE GLOW', duration: '60–75 min', image: 0 },
  { name: 'Manicure care', category: 'beauty', label: 'MOST LOVED', duration: '45–60 min', image: 1 },
  { name: 'Pedicure care', category: 'beauty', label: 'SLOW DOWN', duration: '60 min', image: 2 },
  { name: 'Head & shoulder reset', category: 'spa', label: 'UNWIND', duration: '30 min', image: 3 },
  { name: 'Men’s spa care', category: 'spa', label: 'A MOMENT TO UNWIND', duration: 'By consultation', image: 14 },
  { name: 'Hair spa ritual', category: 'hair', label: 'HAIR CARE', duration: '60 min', image: 4 },
  { name: 'Haircut & style', category: 'hair', label: 'FRESH START', duration: '45 min', image: 5 },
  { name: 'Men’s grooming', category: 'grooming', label: 'FEEL LIKE YOU', duration: '45–60 min', image: 6 },
  { name: 'Party-ready look', category: 'makeup', label: 'MAKE IT A MOMENT', duration: '90 min', image: 7 },
  { name: 'Pre-bridal care', category: 'prebridal', label: 'FOR YOUR BIG DAY', duration: 'By consultation', image: 15 },
  { name: 'HydraGlo facial', category: 'beauty', label: 'A DEEPER GLOW', duration: '75 min', image: 9 },
  { name: 'Hair styling', category: 'hair', label: 'STYLE YOUR WAY', duration: '45 min', image: 10 },
  { name: 'Men’s haircut', category: 'grooming', label: 'FRESH CUT', duration: '30 min', image: 11 },
  { name: 'Mehendi at home', category: 'mehendi', label: 'WEDDING DETAILS', duration: 'By consultation', image: 12 },
  { name: 'Waxing & hair removal', category: 'beauty', label: 'SMOOTH SKIN CARE', duration: 'By consultation', image: 13 },
  { name: 'Body spa ritual', category: 'spa', label: 'BODY & WELLNESS', duration: 'By consultation', image: 16 },
  { name: 'Bridal makeup', category: 'makeup', label: 'YOUR WEDDING DAY', duration: 'By consultation', image: 8 }
];

const serviceDescriptions = {
  'Facial ritual': 'An at-home facial session focused on hydration and a refreshed feel.',
  'Manicure care': 'Shape, care for and finish your nails in the comfort of home.',
  'Pedicure care': 'A relaxing foot-care ritual for a polished, refreshed feel.',
  'Head & shoulder reset': 'Set aside a moment for gentle head and shoulder care.',
  'Men’s spa care': 'A restorative at-home spa experience, arranged by consultation.',
  'Hair spa ritual': 'Make time for a nourishing hair-care and spa session.',
  'Haircut & style': 'Refresh your look with an at-home cut and styling session.',
  'Men’s grooming': 'A comfortable at-home grooming session tailored to your style.',
  'Party-ready look': 'Makeup for celebrations and special evenings at home.',
  'Pre-bridal care': 'Explore beauty-care options as you prepare for your wedding.',
  'HydraGlo facial': 'A hydrating facial experience for a refreshed-looking complexion.',
  'Hair styling': 'Choose an at-home style for a special day or everyday look.',
  'Men’s haircut': 'A convenient at-home haircut, arranged around your routine.',
  'Mehendi at home': 'Add a personal touch to your celebration with mehendi.',
  'Waxing & hair removal': 'Hair-removal services can be discussed by consultation.',
  'Body spa ritual': 'Unwind with a body-care experience arranged by consultation.',
  'Bridal makeup': 'A wedding-day makeup service, planned by consultation.'
};

const faqs = [
  ['Which areas do you serve in Gorakhpur and Uttar Pradesh?', 'MyHomeParlour serves Gorakhpur neighborhoods including Golghar, Civil Lines, Betiahata, Mohaddipur, Taramandal, Kunraghat, and Rustampur, as well as select areas across Uttar Pradesh. Availability may vary by service and exact location.'],
  ['What should I expect during an at-home appointment?', 'The services shown here are presented as at-home salon experiences. Details and inclusions can vary by treatment; check the service information before arranging a real appointment.'],
  ['Can I choose a time that works for me?', 'The appointment panel on this page is a preview only. It does not show live appointment slots or confirm a booking.'],
  ['How do I know which service is right for me?', 'Browse the service categories and choose the treatment that best matches what you have in mind. Service-specific details should be confirmed before a real appointment.'],
  ['Can I book through this website?', 'No. This is a front-end demonstration. The appointment panel only creates a sample summary in your browser and does not send personal details or submit a booking.']
];

const grid = document.querySelector('#serviceGrid');
const modal = document.querySelector('#bookingModal');
const select = document.querySelector('#serviceSelect');
const pin = document.querySelector('#pinInput');
const dateInput = document.querySelector('#dateInput');
const timeSelect = document.querySelector('#timeSelect');
const customerName = document.querySelector('#customerName');
const customerPhone = document.querySelector('#customerPhone');
const customerAddress = document.querySelector('#customerAddress');
const result = document.querySelector('#bookingResult');
const heroVideo = document.querySelector('.hero-background-video');
const siteHeader = document.querySelector('.site-header');
const heroSection = document.querySelector('.hero');
let lastFocusedElement = null;
let revealObserver;

function localDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

dateInput.min = localDateValue(new Date());

function observeRevealTargets(root = document) {
  const targets = root.querySelectorAll('.reveal-on-scroll:not(.is-visible)');
  if (!('IntersectionObserver' in window)) {
    targets.forEach(target => target.classList.add('is-visible'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
  }
  targets.forEach(target => revealObserver.observe(target));
}

function cardTemplate(service, index) {
  const photoSrc = serviceImageSources[service.image];
  const photoAlt = `${service.name} — at-home salon service in Gorakhpur, Uttar Pradesh`;
  const description = serviceDescriptions[service.name];
  return `<article class="service-card" data-category="${service.category}" data-service="${index}" tabindex="0" aria-label="${service.name}">
    <div class="service-art"><img class="service-photo" src="${photoSrc}" alt="${photoAlt}" loading="lazy" decoding="async"><span class="service-tag">${service.label}</span></div>
    <div class="service-info"><h3>${service.name}</h3><p class="service-description">${description}</p><div class="service-meta">At-home service · ${service.duration}</div>
      <div class="service-bottom"><span class="service-detail">Explore this service</span><button class="add-service" type="button" aria-label="Explore ${service.name}">+</button></div>
    </div>
  </article>`;
}

function selectService(index) {
  openModal(index);
}

function renderServices(filter) {
  grid.innerHTML = services.map((service, index) => ({ service, index }))
    .filter(({ service }) => service.category === filter)
    .map(({ service, index }) => cardTemplate(service, index))
    .join('');
  grid.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => selectService(Number(card.dataset.service)));
    card.addEventListener('keydown', event => {
      if (event.target !== card) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectService(Number(card.dataset.service));
      }
    });
    card.classList.add('reveal-on-scroll');
  });
  observeRevealTargets(grid);
}

function applyServiceFilter(filter) {
  document.querySelectorAll('.service-category').forEach(category => {
    category.classList.toggle('active', category.dataset.categoryFilter === filter);
    category.setAttribute('aria-pressed', String(category.dataset.categoryFilter === filter));
  });
  renderServices(filter);
}
applyServiceFilter('beauty');
document.querySelectorAll('.service-category').forEach(category => category.addEventListener('click', () => {
  applyServiceFilter(category.dataset.categoryFilter);
}));

services.forEach((service, index) => {
  const option = document.createElement('option');
  option.value = String(index);
  option.textContent = service.name;
  select.append(option);
});

function openModal(serviceIndex = null) {
  lastFocusedElement = document.activeElement;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  result.textContent = '';
  select.value = serviceIndex === null ? '' : String(serviceIndex);
  dateInput.value = '';
  timeSelect.value = '';
  customerName.value = '';
  customerPhone.value = '';
  customerAddress.value = '';
  pin.value = '';
  window.setTimeout(() => select.focus(), 60);
}

function closeModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  result.textContent = '';
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

document.querySelectorAll('[data-open-booking]').forEach(button => button.addEventListener('click', () => openModal()));
document.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('show')) closeModal();
});

document.querySelector('#continueBooking').addEventListener('click', () => {
  const service = select.value === '' ? undefined : services[Number(select.value)];
  const preferredDate = dateInput.value;
  const preferredTime = timeSelect.value;
  const name = customerName.value.trim();
  const phone = customerPhone.value.replace(/\D/g, '');
  const address = customerAddress.value.trim();
  const postal = pin.value.trim();
  if (!service) {
    result.classList.add('error');
    result.textContent = 'Choose a service to preview your request.';
    select.focus();
    return;
  }
  const selectedDate = preferredDate ? new Date(`${preferredDate}T00:00:00`) : null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (!selectedDate || selectedDate < today) {
    result.classList.add('error');
    result.textContent = 'Choose today or a future date for your preview.';
    dateInput.focus();
    return;
  }
  if (!preferredTime) {
    result.classList.add('error');
    result.textContent = 'Choose a preferred time for your preview.';
    timeSelect.focus();
    return;
  }
  if (name.length < 2) {
    result.classList.add('error');
    result.textContent = 'Enter your name to preview the request.';
    customerName.focus();
    return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    result.classList.add('error');
    result.textContent = 'Enter a valid 10-digit Indian mobile number.';
    customerPhone.focus();
    return;
  }
  if (address.length < 8) {
    result.classList.add('error');
    result.textContent = 'Enter a complete service address for your preview.';
    customerAddress.focus();
    return;
  }
  if (!/^\d{6}$/.test(postal)) {
    result.classList.add('error');
    result.textContent = 'Enter a valid 6-digit area PIN code.';
    pin.focus();
    return;
  }
  result.classList.remove('error');
  result.innerHTML = `<strong>Preview ready — nothing is booked.</strong><br>${service.name} · ${service.duration}<br>${selectedDate.toLocaleDateString()} · ${preferredTime}<br>Area PIN: ${postal}<br><small>Your personal details are not shown or sent. No slot has been reserved.</small>`;
});

document.querySelector('#faqList').innerHTML = faqs.map(([question, answer], index) => `
  <div class="faq-item ${index === 0 ? 'open' : ''}">
    <button class="faq-question" aria-expanded="${index === 0 ? 'true' : 'false'}"><span>${question}</span><span aria-hidden="true">+</span></button>
    <div class="faq-answer">${answer}</div>
  </div>`).join('');
document.querySelectorAll('.faq-question').forEach(button => button.addEventListener('click', () => {
  const item = button.closest('.faq-item');
  const isOpen = !item.classList.contains('open');
  item.classList.toggle('open', isOpen);
  button.setAttribute('aria-expanded', String(isOpen));
}));

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));

if (heroVideo) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  reducedMotion.addEventListener('change', event => {
    if (event.matches) heroVideo.pause();
  });
  if (reducedMotion.matches) heroVideo.pause();
}

const updateHeaderAppearance = () => {
  siteHeader.classList.toggle('is-scrolled', heroSection.getBoundingClientRect().bottom <= siteHeader.offsetHeight);
};
window.addEventListener('scroll', updateHeaderAppearance, { passive: true });
updateHeaderAppearance();

document.querySelectorAll('.proof-strip,.section-heading,.service-foot,.how-copy,.gallery-photo,.quote-section,.faq-item,.app-banner,.careers-section,.contact-section,.footer-main').forEach(element => element.classList.add('reveal-on-scroll'));
observeRevealTargets();

const serviceShowcase = document.querySelector('[data-service-showcase]');
if (serviceShowcase) {
  const showcaseSlides = Array.from(serviceShowcase.querySelectorAll('[data-showcase-slide]'));
  const showcaseMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let showcaseIndex = 0;
  let rotationTimeout;
  let transitionTimeout;

  const clearShowcaseTimers = () => {
    window.clearTimeout(rotationTimeout);
    window.clearTimeout(transitionTimeout);
    rotationTimeout = undefined;
    transitionTimeout = undefined;
  };

  const scheduleShowcaseRotation = () => {
    if (showcaseMotionPreference.matches || showcaseSlides.length < 2) return;
    rotationTimeout = window.setTimeout(rotateShowcase, 3200);
  };

  const rotateShowcase = () => {
    const currentSlide = showcaseSlides[showcaseIndex];
    currentSlide.classList.add('is-leaving');
    transitionTimeout = window.setTimeout(() => {
      currentSlide.classList.remove('is-active', 'is-leaving');
      currentSlide.setAttribute('aria-hidden', 'true');
      showcaseIndex = (showcaseIndex + 1) % showcaseSlides.length;
      const nextSlide = showcaseSlides[showcaseIndex];
      nextSlide.classList.add('is-active');
      nextSlide.setAttribute('aria-hidden', 'false');
      transitionTimeout = undefined;
      scheduleShowcaseRotation();
    }, 700);
  };

  showcaseMotionPreference.addEventListener('change', event => {
    clearShowcaseTimers();
    if (event.matches) {
      showcaseSlides.forEach((slide, index) => {
        slide.classList.toggle('is-active', index === showcaseIndex);
        slide.classList.remove('is-leaving');
        slide.setAttribute('aria-hidden', String(index !== showcaseIndex));
      });
    } else {
      scheduleShowcaseRotation();
    }
  });

  scheduleShowcaseRotation();
}
