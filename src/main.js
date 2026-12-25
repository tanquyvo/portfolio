import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mediaManifest } from './media-manifest.js';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
let lenis = null;

// Smooth scrolling synchronized with ScrollTrigger.
if (!prefersReducedMotion) {
  lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.08,
    anchors: false
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Navigation + mobile overlay.
const header = document.querySelector('#site-header');
const menuToggle = document.querySelector('#menu-toggle');
const menuClose = document.querySelector('#menu-close');
const mobileMenu = document.querySelector('#mobile-menu');

function closeMobileMenu() {
  mobileMenu?.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  mobileMenu?.setAttribute('aria-hidden', 'true');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('is-open');
  document.body.classList.toggle('menu-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
});
menuClose?.addEventListener('click', closeMobileMenu);

function scrollToTarget(target) {
  if (!target) return;
  closeMobileMenu();
  const offset = target.id === 'home' ? 0 : -90;
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.05, lock: false });
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  }
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const selector = link.getAttribute('href');
    const target = selector && document.querySelector(selector);
    if (!target) return;
    event.preventDefault();
    history.replaceState(null, '', selector);
    scrollToTarget(target);
  });
});

// Global progress and active section state.
const progressFill = document.querySelector('#scroll-progress-fill');
const navLinks = [...document.querySelectorAll('.desktop-nav .nav-link')];
const sections = ['home', 'about', 'education', 'toolkit', 'experience', 'works', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function updateProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  if (progressFill) progressFill.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  header?.classList.toggle('is-scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('is-active', active);
      });
    });
  }, { rootMargin: '-30% 0px -58% 0px', threshold: 0 });
  sections.forEach((section) => sectionObserver.observe(section));
}

// Reusable in-page carousels.
document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('.carousel-track');
  const slides = [...carousel.querySelectorAll('.carousel-slide')];
  const prev = carousel.querySelector('.carousel-prev');
  const next = carousel.querySelector('.carousel-next');
  const count = carousel.querySelector('.carousel-count');
  const dotsWrap = carousel.querySelector('.carousel-dots');
  if (!track || slides.length === 0) return;

  let index = 0;
  const dots = slides.map((_, dotIndex) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Go to slide ${dotIndex + 1}`);
    dot.addEventListener('click', () => goTo(dotIndex));
    dotsWrap?.append(dot);
    return dot;
  });

  function goTo(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    track.style.transform = `translate3d(${-index * 100}%, 0, 0)`;
    if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('is-active', dotIndex === index);
      dot.setAttribute('aria-current', dotIndex === index ? 'true' : 'false');
    });
    if (prev) prev.disabled = slides.length < 2;
    if (next) next.disabled = slides.length < 2;
  }

  prev?.addEventListener('click', () => goTo(index - 1));
  next?.addEventListener('click', () => goTo(index + 1));
  goTo(0);

  let touchStartX = 0;
  const viewport = carousel.querySelector('.carousel-viewport');
  viewport?.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  viewport?.addEventListener('touchend', (event) => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) goTo(index + (delta < 0 ? 1 : -1));
  }, { passive: true });
});

// Progressive Disclosure: Story Modal.
const storyMap = {
  bigcamp: {
    kicker: 'Agency Experience · Sep – Dec 2026',
    title: 'BigCamp Creative Agency',
    blocks: [
      { heading: 'The Role', text: 'BigCamp is a full-service creative agency covering branding, POSM, packaging, OOH, and campaigns. As Account Intern on Nestlé workstreams, I sat between client requests and our Design team — turning feedback into clear briefs and keeping timelines intact.' },
      { heading: 'Contribution & Impact', list: ['Managed 7–8 major deliverables and 10–12 supporting tasks for MILO Sandwich.', 'Coordinated 5–6 creative adaptation requests for OREO Ice Cream.', 'Handled 8–10 Key Visual adaptation deliverables for Swiss Camp (Nestlé NAN).', 'Tracked content calendars, publishing schedules, and QC reviews for brand consistency.'] },
      { heading: 'What I Took Away', text: 'Good coordination is about shared clarity: making sure everyone knows what needs to happen, who owns it, and when the next handoff is ready.' }
    ]
  },
  'cmo-2026': {
    kicker: 'Margroup · 2026',
    title: 'CMO Think And Action 2026',
    blocks: [
      { heading: 'The Context', text: 'With 11+ years of history, CMO Think And Action is one of Southern Vietnam’s largest marketing competitions. Delivering it meant balancing parallel workstreams, speakers, and sponsors around one shared timeline.' },
      { heading: 'Contribution & Impact', list: ['Led 34 team members across event development and on-site execution.', 'Reached 4,000+ people across digital and offline touchpoints, welcoming 1,700+ attendees with an 80% satisfaction rate.', 'Managed end-to-end programme milestones, speaker briefs, training sessions, and sponsor/participant gift strategies.'] },
      { heading: 'What I Learned', text: 'Making decisions under pressure without losing sight of the bigger picture — seeing how each small task shapes the whole attendee experience.' }
    ]
  },
  'kpsnd-2025': {
    kicker: 'Margroup · 2025',
    title: 'Kham Pha Su Nang Dong 2025',
    blocks: [
      { heading: 'The Context', text: 'A large-scale freshman orientation programme designed to bring campus information, energy, and belonging together for incoming UEH students.' },
      { heading: 'Contribution & Impact', list: ['Led 29 team members from planning through execution.', 'Welcomed 1,700+ incoming freshmen — roughly 70% attendance growth over the previous year.', 'Managed the end-to-end timeline, external collaborators, and programme storytelling.'] },
      { heading: 'What I Learned', text: 'Plan from the participant’s point of view: what they notice first, how they move between touchpoints, and what sticks with them after the day ends.' }
    ]
  },
  'cmo-2025': {
    kicker: 'Margroup · 2025',
    title: 'CMO Think And Action 2025',
    blocks: [
      { heading: 'The Context', text: 'My first time behind the scenes of a major marketing competition, supporting preparation and on-site delivery from registration to Gala Night.' },
      { heading: 'Contribution & Impact', list: ['Led a 6-person logistics subteam for smooth prep and on-site operations.', 'Supported registration (3,000+ registrations) and Gala Night execution (990+ attendees).', 'Designed and delivered gift sets for finalists, sponsors, and attending students.'] },
      { heading: 'What I Learned', text: 'Balancing my own workload with a shared timeline and turning creative concepts into tangible details people can hold and remember.' }
    ]
  },
  'project-koko': {
    kicker: 'Heading For The Future · Business Management',
    title: 'Koko Krunch Strawberry',
    blocks: [
      { heading: 'The Challenge', text: 'Turn a new flavour opportunity in Ready-To-Eat Cereal into a coordinated launch across Marketing, Sales, HR, Supply Chain, and Finance inside a VND 3B budget.' },
      { heading: 'My Role & Contribution', text: 'As Team Leader, I drove category & consumer research, segmentation, insight development, Big Idea & Key Message, and cross-functional alignment.' },
      { heading: 'What I Learned', text: 'A real go-to-market plan isn’t five separate department decks — it’s one shared operating picture where every function knows its role and timing.' }
    ]
  },
  'project-huda': {
    kicker: 'Heading For The Future · Business Management',
    title: 'Huda Ice Twist',
    blocks: [
      { heading: 'The Challenge', text: 'Reach young Lager drinkers (18–30), lower price-related hesitation, and drive first-sip trial for lemon-flavoured Huda Ice Twist within a VND 40B launch budget.' },
      { heading: 'My Role & Contribution', text: 'As Team Leader, I led market research, defined the primary target audience, and synthesised findings into actionable consumer insights.' },
      { heading: 'What I Learned', text: 'Fresh creative ideas only land when they answer a real hesitation — find the barrier behind the behaviour first.' }
    ]
  },
  'project-scentie': {
    kicker: 'E-Commerce · Business & Digital Development',
    title: 'SCENTIE — Find your mood',
    blocks: [
      { heading: 'The Idea', text: 'A fragrance concept built around five moods — Focus, Energy, Calm, Date, and Fun — giving each mood its own identity inside one cohesive store.' },
      { heading: 'My Role & Contribution', text: 'Worked across mood & product planning, combo pricing, packaging direction, financial planning, site architecture, and front-end build in HTML, CSS, and JS.' },
      { heading: 'What I Learned', text: 'E-commerce works when every decision connects: naming, pricing, layout, and checkout should all make the next step feel obvious.' }
    ]
  },
  'project-babe': {
    kicker: 'Digital Creatory 2026 · IMC Planning',
    title: 'Laboratorios BABÉ — STOP AKN',
    blocks: [
      { heading: 'The Challenge', text: 'Build top-of-mind awareness among 18–25s with oily, acne-prone skin and make Spanish dermo-cosmetic science feel approachable inside a VND 3B budget.' },
      { heading: 'My Role & Contribution', text: 'Conducted market & consumer trend research, defined segmentation, crafted insights, Big Idea, and Key Message, and co-developed the 3-month IMC plan with Team ECOMMark.' },
      { heading: 'What I Learned', text: 'Skincare communication works best when clinical credibility meets empathy — clear enough to trust, warm enough to relate to.' }
    ]
  }
};

const storyModal = document.querySelector('#story-modal');
const storyModalKicker = document.querySelector('#story-modal-kicker');
const storyModalTitle = document.querySelector('#story-modal-title');
const storyModalBody = document.querySelector('#story-modal-body');

function openStory(storyId) {
  const story = storyMap[storyId];
  if (!story || !storyModal) return;
  storyModalKicker.textContent = story.kicker;
  storyModalTitle.textContent = story.title;
  storyModalBody.innerHTML = story.blocks.map((block) => {
    const content = block.list
      ? `<ul>${block.list.map((item) => `<li>${item}</li>`).join('')}</ul>`
      : `<p>${block.text}</p>`;
    return `<section class="story-block glass-surface"><h3>${block.heading}</h3>${content}</section>`;
  }).join('');

  if (!storyModal.open) storyModal.showModal();
  const shell = storyModal.querySelector('.story-modal-shell');
  if (shell && !prefersReducedMotion) {
    gsap.fromTo(shell, { autoAlpha: 0, y: 24, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: 'power3.out', clearProps: 'transform' });
  }
}
function closeStory() { if (storyModal?.open) storyModal.close(); }

document.querySelectorAll('[data-open-story]').forEach((btn) => btn.addEventListener('click', () => openStory(btn.dataset.openStory)));
document.querySelectorAll('[data-close-story]').forEach((btn) => btn.addEventListener('click', closeStory));
storyModal?.addEventListener('click', (event) => { if (event.target === storyModal) closeStory(); });

// Full-screen carousel modal for slide decks.
const deckMap = {
  'outcome-cmo-2025': { title: 'CMO Think And Action 2025', kicker: 'Event Outcome / Personal Design', slides: mediaManifest.outcomes['cmo-2025'] },
  'outcome-kpsnd-2025': { title: 'KHAM PHA SU NANG DONG 2025', kicker: 'Event Outcome / Personal Design', slides: mediaManifest.outcomes['kpsnd-2025'] },
  'outcome-cmo-2026': { title: 'CMO Think And Action 2026', kicker: 'Event Outcome / Personal Design', slides: mediaManifest.outcomes['cmo-2026'] },
  'project-koko': { title: 'Koko Krunch Strawberry', kicker: 'Heading For The Future / Business Management', slides: mediaManifest.projects['koko-krunch'] },
  'project-scentie': { title: 'SCENTIE — Find your mood', kicker: 'E-Commerce Project / Proposal Deck', slides: mediaManifest.projects['scentie-ecommerce'] },
  'project-babe': { title: 'Digital Creatory 2026 — BABÉ', kicker: 'IMC Campaign / Proposal Deck', slides: mediaManifest.projects['babe-digital-creatory'] },
  'project-huda': { title: 'Huda Ice Twist', kicker: 'Heading For The Future / Campaign Proposal', slides: mediaManifest.projects['huda-ice-twist'] }
};

const deckModal = document.querySelector('#deck-modal');
const deckModalTitle = document.querySelector('#deck-modal-title');
const deckModalKicker = document.querySelector('#deck-modal-kicker');
const deckModalImage = document.querySelector('#deck-modal-image');
const deckModalCount = document.querySelector('#deck-modal-count');
const deckModalCaption = document.querySelector('#deck-modal-caption');
const deckPrev = document.querySelector('.deck-prev');
const deckNext = document.querySelector('.deck-next');
let activeDeck = null;
let activeDeckIndex = 0;

function preloadDeckSlide(index) {
  if (!activeDeck?.slides?.length) return;
  const slide = activeDeck.slides[(index + activeDeck.slides.length) % activeDeck.slides.length];
  const preloader = new Image();
  preloader.src = slide.src;
}

function renderDeckSlide(index) {
  if (!activeDeck?.slides?.length) return;
  const slides = activeDeck.slides;
  activeDeckIndex = (index + slides.length) % slides.length;
  const slide = slides[activeDeckIndex];
  deckModalImage.classList.add('is-loading');
  deckModalImage.alt = `${activeDeck.title} — slide ${activeDeckIndex + 1}`;
  deckModalImage.onload = () => deckModalImage.classList.remove('is-loading');
  deckModalImage.onerror = () => deckModalImage.classList.remove('is-loading');
  deckModalImage.src = slide.src;
  deckModalCount.textContent = `${String(activeDeckIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  deckModalCaption.textContent = slide.label || `Slide ${activeDeckIndex + 1}`;
  deckPrev.disabled = slides.length < 2;
  deckNext.disabled = slides.length < 2;
  preloadDeckSlide(activeDeckIndex + 1);
}

let deckClosing = false;
function openDeck(deckId) {
  const deck = deckMap[deckId];
  if (!deck?.slides?.length || !deckModal) return;
  activeDeck = deck;
  activeDeckIndex = 0;
  deckModalTitle.textContent = deck.title;
  deckModalKicker.textContent = deck.kicker;
  renderDeckSlide(0);
  if (!deckModal.open) deckModal.showModal();
  deckClosing = false;
  const shell = deckModal.querySelector('.deck-modal-shell');
  if (shell && !prefersReducedMotion) {
    gsap.fromTo(shell, { autoAlpha: 0, y: 24, scale: 0.95 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: 'back.out(1.2)', clearProps: 'transform' });
  }
}

function closeDeck() {
  if (!deckModal?.open || deckClosing) return;
  const shell = deckModal.querySelector('.deck-modal-shell');
  if (!prefersReducedMotion && shell) {
    deckClosing = true;
    gsap.to(shell, { autoAlpha: 0, y: 14, scale: 0.97, duration: 0.18, ease: 'power2.in', onComplete: () => { deckModal.close(); deckClosing = false; } });
  } else {
    deckModal.close();
  }
}

document.querySelectorAll('[data-open-deck]').forEach((button) => button.addEventListener('click', () => openDeck(button.dataset.openDeck)));
document.querySelectorAll('[data-close-deck]').forEach((button) => button.addEventListener('click', closeDeck));
deckPrev?.addEventListener('click', () => renderDeckSlide(activeDeckIndex - 1));
deckNext?.addEventListener('click', () => renderDeckSlide(activeDeckIndex + 1));
deckModal?.addEventListener('click', (event) => { if (event.target === deckModal) closeDeck(); });
document.addEventListener('keydown', (event) => {
  if (!deckModal?.open) return;
  if (event.key === 'ArrowLeft') renderDeckSlide(activeDeckIndex - 1);
  if (event.key === 'ArrowRight') renderDeckSlide(activeDeckIndex + 1);
});

// ==========================================================================
// CINEMATIC SCROLLYTELLING, KINETIC TYPOGRAPHY & PARALLAX
// ==========================================================================
if (!prefersReducedMotion) {
  // Cover initial entrance
  gsap.from('.cover-kicker', { y: 16, autoAlpha: 0, duration: 0.6, delay: 0.08, ease: 'power2.out' });
  gsap.from('.cover-title span', { y: 48, rotate: -2, autoAlpha: 0, duration: 0.85, stagger: 0.12, delay: 0.14, ease: 'power3.out' });
  gsap.from('.cover-welcome, .scroll-invite', { y: 20, autoAlpha: 0, duration: 0.68, stagger: 0.1, delay: 0.36, ease: 'power2.out' });
  gsap.from('.cover-side-sticker, .cover-spark, .cover-doodle-squiggle', { scale: 0.5, rotation: -18, autoAlpha: 0, duration: 0.72, stagger: 0.08, delay: 0.46, ease: 'back.out(1.7)' });

  // Kinetic Typography: staggered line reveals on all section headings
  gsap.utils.toArray('.kinetic-heading').forEach((heading) => {
    const lines = heading.querySelectorAll('.kinetic-line');
    if (!lines.length) return;
    gsap.from(lines, {
      y: 44,
      skewY: 2.5,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: heading, start: 'top 84%', once: true }
    });
  });

  // Parallax & floating elements
  gsap.utils.toArray('[data-parallax]').forEach((el) => {
    const factor = parseFloat(el.dataset.parallax || '0.1');
    gsap.to(el, {
      y: () => -120 * factor,
      rotation: factor > 0 ? 12 : -12,
      ease: 'none',
      scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: 0.8 }
    });
  });

  // 4 Cinematic Pinned Scenes on Desktop (>= 960px)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 960px)', () => {
    // Scene 1: Cover kinetic split + sun prism expansion
    const cover = document.querySelector('.cover-section');
    if (cover) {
      const coverTl = gsap.timeline({
        scrollTrigger: {
          trigger: cover,
          start: 'top top',
          end: '+=460',
          pin: true,
          scrub: 0.7,
          anticipatePin: 1
        }
      });
      coverTl
        .to('.kinetic-cover-top', { xPercent: -10, scale: 1.06, ease: 'none' }, 0)
        .to('.kinetic-cover-bottom', { xPercent: 10, scale: 1.06, ease: 'none' }, 0)
        .to('.cover-sun', { scale: 1.24, opacity: 0.9, ease: 'none' }, 0)
        .to('.sticker-hello', { x: -48, y: -30, rotation: -22, ease: 'none' }, 0)
        .to('.sticker-chaos', { x: 48, y: -24, rotation: 18, ease: 'none' }, 0)
        .to('.sticker-smiley', { x: 36, y: 30, rotation: 40, ease: 'none' }, 0);
    }

    // Scene 2: Toolkit Alter-Ego Stage pinned alongside Bento cards
    const toolkitCol = document.querySelector('.toolkit-pinned-col');
    const toolkitBento = document.querySelector('.toolkit-bento-col');
    if (toolkitCol && toolkitBento) {
      ScrollTrigger.create({
        trigger: '.toolkit-stage-layout',
        start: 'top 110px',
        end: () => `+=${Math.max(0, toolkitBento.offsetHeight - toolkitCol.offsetHeight)}`,
        pin: toolkitCol,
        pinSpacing: true,
        invalidateOnRefresh: true
      });
    }

    // Scene 3: Choose a folder directory pinned fan-out
    const dir = document.querySelector('.experience-directory');
    const folders = gsap.utils.toArray('.experience-folder');
    if (dir && folders.length) {
      gsap.from(folders, {
        y: 48,
        scale: 0.92,
        rotate: (i) => (i === 0 ? -3 : i === 2 ? 3 : 0),
        autoAlpha: 0,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: dir,
          start: 'top 20%',
          end: '+=340',
          pin: true,
          scrub: 0.7,
          anticipatePin: 1
        }
      });
    }

    // Scene 4: Closing kinetic convergence
    const closing = document.querySelector('.closing-section');
    if (closing) {
      // Keep the closing choreography, but do not pin this section.
      // Pinning here was holding the previous Works viewport in place and
      // creating a visual overlap/jump as Contact entered the scroll flow.
      const closeTl = gsap.timeline({
        scrollTrigger: {
          trigger: closing,
          start: 'top 82%',
          end: 'bottom 18%',
          scrub: 0.7,
          invalidateOnRefresh: true
        }
      });
      closeTl
        .from('.closing-line-one', { xPercent: -14, autoAlpha: 0.3, ease: 'none' }, 0)
        .from('.closing-line-two', { xPercent: 14, autoAlpha: 0.3, ease: 'none' }, 0)
        .to('.closing-sticker', { rotation: 18, scale: 1.08, ease: 'none' }, 0);
    }
  });

  // Scroll-triggered card & metric reveals
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    if (el.classList.contains('experience-directory')) return;
    gsap.from(el, {
      y: 36, autoAlpha: 0, duration: 0.75, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 86%', once: true }
    });
  });

  gsap.utils.toArray('.impact-stats-grid').forEach((grid) => {
    gsap.from(grid.querySelectorAll('.impact-stat'), {
      y: 20, scale: 0.95, autoAlpha: 0, duration: 0.56, stagger: 0.08, ease: 'back.out(1.3)',
      scrollTrigger: { trigger: grid, start: 'top 88%', once: true }
    });
  });
}

// ==========================================================================
// PLAYFUL MICRO-INTERACTIONS: CUSTOM CURSOR, POP STICKERS, MAGNETIC & TILT
// ==========================================================================
// Pop Stickers (works on both desktop & touch!)
document.querySelectorAll('.pop-sticker').forEach((sticker) => {
  sticker.addEventListener('click', (event) => {
    const label = sticker.dataset.pop || 'POP!';
    if (!prefersReducedMotion) {
      gsap.timeline()
        .to(sticker, { scale: 1.18, rotate: -6, duration: 0.12, ease: 'power2.out' })
        .to(sticker, { scale: 1, rotate: 0, duration: 0.45, ease: 'elastic.out(1, 0.45)' });

      const burst = document.createElement('span');
      burst.className = 'pop-burst';
      burst.textContent = label;
      const rect = sticker.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;
      burst.style.left = `${x}px`;
      burst.style.top = `${y}px`;
      document.body.append(burst);

      gsap.fromTo(burst,
        { xPercent: -50, yPercent: -50, scale: 0.5, autoAlpha: 1 },
        { y: -56, scale: 1.1, autoAlpha: 0, duration: 0.72, ease: 'power2.out', onComplete: () => burst.remove() }
      );
    }
  });
});

if (canHover && !prefersReducedMotion) {
  // Custom Liquid Glass Cursor
  const cursor = document.querySelector('#playful-cursor');
  const cursorLabel = cursor?.querySelector('.cursor-label');
  if (cursor && cursorLabel) {
    const xTo = gsap.quickTo(cursor, 'left', { duration: 0.18, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'top', { duration: 0.18, ease: 'power3.out' });

    window.addEventListener('pointermove', (event) => {
      cursor.classList.add('is-visible');
      xTo(event.clientX);
      yTo(event.clientY);
    });
    document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));

    document.querySelectorAll('[data-cursor]').forEach((target) => {
      target.addEventListener('pointerenter', () => {
        cursorLabel.textContent = target.dataset.cursor || '';
        cursor.classList.add('has-label');
      });
      target.addEventListener('pointerleave', () => {
        cursor.classList.remove('has-label');
      });
    });
  }

  // Cursor specular sheen on glass cards
  document.querySelectorAll('.glass-interactive').forEach((el) => {
    el.addEventListener('pointermove', (event) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mouse-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty('--mouse-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
    });
  });

  // Magnetic buttons
  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('pointermove', (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.24;
      gsap.to(btn, { x: dx, y: dy, duration: 0.24, ease: 'power2.out', overwrite: true });
    });
    btn.addEventListener('pointerleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.45)', overwrite: true });
    });
  });

  // 3D Tilt cards
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      gsap.to(card, { rotateY: (px - 0.5) * 7, rotateX: (0.5 - py) * 7, transformPerspective: 1000, duration: 0.3, ease: 'power2.out', overwrite: true });
    });
    card.addEventListener('pointerleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.55, ease: 'elastic.out(1, 0.55)', overwrite: true });
    });
  });

  // Mascot playful interaction
  const mascotStage = document.querySelector('.toolkit-mascot-stage');
  const mascot = document.querySelector('.toolkit-mascot');
  if (mascotStage && mascot) {
    mascotStage.addEventListener('pointermove', (event) => {
      const rect = mascotStage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(mascot, { rotateY: x * 15, rotateX: -y * 12, x: x * 12, y: y * 10, transformPerspective: 850, duration: 0.4, ease: 'power2.out', overwrite: true });
    });
    mascotStage.addEventListener('pointerleave', () => {
      gsap.to(mascot, { rotateX: 0, rotateY: 0, x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)', overwrite: true });
    });
    mascotStage.addEventListener('click', () => {
      gsap.timeline()
        .to(mascot, { y: -28, rotate: -8, duration: 0.16, ease: 'power2.out' })
        .to(mascot, { y: 0, rotate: 5, duration: 0.3, ease: 'bounce.out' })
        .to(mascot, { rotate: 0, duration: 0.2, ease: 'power2.out' });
    });
  }
}

window.addEventListener('load', async () => {
  const imagePromises = [...document.images].map((img) => img.decode?.().catch(() => null));
  await Promise.all([document.fonts?.ready, ...imagePromises]);
  requestAnimationFrame(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    updateProgress();
  });
});
window.addEventListener('resize', () => ScrollTrigger.refresh());
