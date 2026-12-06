/* =============================================
   LAGOSREALTY GROUP - Main JavaScript
   ============================================= */

'use strict';

// ---- Navbar ----
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

function handleNavbarScroll() {
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    navbar.classList.remove('transparent');
  } else {
    navbar.classList.remove('scrolled');
    if (navbar.dataset.transparent === 'true') {
      navbar.classList.add('transparent');
    }
  }
}

if (navbar) {
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();
}

if (navToggle && navMobile) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMobile.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    document.getElementById('overlay')?.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
}

// Close mobile nav on overlay click
document.getElementById('overlay')?.addEventListener('click', closeMobileNav);

function closeMobileNav() {
  navMobile?.classList.remove('open');
  navToggle?.classList.remove('open');
  document.getElementById('overlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

// Active nav link
function setActiveNavLink() {
  const links = document.querySelectorAll(
    '.nav-links a, .nav-mobile a, .lux-nav__links a, .lux-drawer__inner > a'
  );
  const current = window.location.pathname.split('/').pop() || 'index.html';
  const activePage = current === 'property-detail.html' ? 'properties.html' : current;
  links.forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === activePage || (current === '' && href === 'index.html'));
  });
}
setActiveNavLink();


// ---- Scroll to Top ----
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
  }
}, { passive: true });

scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ---- Reveal on Scroll (Intersection Observer) ----
function initRevealAnimations() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el, i) => {
    el.style.transitionDelay = (i * 0.05) + 's';
    observer.observe(el);
  });
}


// ---- Counter Animation ----
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const isDecimal = target % 1 !== 0;
  const duration = 2000;
  const start = performance.now();

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = eased * target;
    el.textContent = isDecimal ? value.toFixed(1) : Math.floor(value).toLocaleString('en-NG');
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}


// ---- Hero Search Tabs ----
function initSearchTabs() {
  const tabs = document.querySelectorAll('.search-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
}


// ---- Testimonials Slider (simple auto-scroll on mobile) ----
function initTestimonialSlider() {
  // For desktop we just show all cards. Mobile gets horizontal scroll.
  // Could be enhanced with a full slider library.
}


// ---- Toast Notification ----
function showToast(message, duration = 3000) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}


// ---- Wishlist (localStorage) ----
function initWishlist() {
  document.querySelectorAll('.card-action-btn[data-id]').forEach(btn => {
    const id = btn.dataset.id;
    const saved = JSON.parse(localStorage.getItem('lagosrealty_wishlist') || '[]');
    if (saved.includes(id)) btn.classList.add('liked');

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const wishlist = JSON.parse(localStorage.getItem('lagosrealty_wishlist') || '[]');
      const idx = wishlist.indexOf(id);
      if (idx === -1) {
        wishlist.push(id);
        btn.classList.add('liked');
        showToast('Saved to wishlist');
      } else {
        wishlist.splice(idx, 1);
        btn.classList.remove('liked');
        showToast('Removed from wishlist');
      }
      localStorage.setItem('lagosrealty_wishlist', JSON.stringify(wishlist));
    });
  });
}


// ---- Smooth anchor scroll ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 90;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


// ---- Property Gallery (detail page) ----
function initGallery() {
  const mainImg = document.getElementById('galleryMain');
  const thumbs = document.querySelectorAll('.gallery-thumb');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');

  if (!mainImg || !thumbs.length) return;

  let currentIndex = 0;

  function setActive(index) {
    thumbs.forEach(t => t.classList.remove('active'));
    thumbs[index].classList.add('active');
    mainImg.src = thumbs[index].querySelector('img').src;
    mainImg.alt = thumbs[index].querySelector('img').alt;
    currentIndex = index;
  }

  thumbs.forEach((thumb, i) => {
    thumb.addEventListener('click', () => setActive(i));
  });

  prevBtn?.addEventListener('click', () => {
    setActive((currentIndex - 1 + thumbs.length) % thumbs.length);
  });

  nextBtn?.addEventListener('click', () => {
    setActive((currentIndex + 1) % thumbs.length);
  });

  setActive(0);
}


// ---- Property Detail Tabs ----
function initPropertyTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab)?.classList.add('active');
    });
  });
}


// ---- Contact Form ----
const contactEmail = 'enniewealth209@gmail.com';

function openEmailDraft(form, subject) {
  const body = Array.from(new FormData(form).entries())
    .map(([field, value]) => `${field}: ${value}`)
    .join('\n');
  const link = document.createElement('a');
  link.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  link.hidden = true;
  document.body.appendChild(link);
  link.click();
  link.remove();
  showToast(`Your email app should open with a draft. Review and send it, or email ${contactEmail} directly.`);
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    openEmailDraft(form, 'Website contact enquiry');
  });
}

function initNewsletterForms() {
  document.querySelectorAll('.lux-footer__form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      openEmailDraft(form, 'Property alerts subscription request');
    });
  });
}

// ---- Inquiry Form (sidebar) ----
function initInquiryForm() {
  const form = document.getElementById('inquiryForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('detailTitle')?.textContent.trim();
    openEmailDraft(form, title ? `Property enquiry: ${title}` : 'Website property enquiry');
  });
}


// ---- Init All ----
document.addEventListener('DOMContentLoaded', () => {
  initRevealAnimations();
  initCounters();
  initSearchTabs();
  initWishlist();
  initGallery();
  initPropertyTabs();
  initContactForm();
  initNewsletterForms();
  initInquiryForm();
});
