/* ═══════════════════════════════════════════════════════════
   LAGOSREALTY — LUXURY FRONTEND INTERACTIONS
   ═══════════════════════════════════════════════════════════ */

'use strict';

// ====================
// CUSTOM CURSOR
// ====================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

if (window.innerWidth > 1024 && cursor && cursorFollower) {
  cursor.style.display = 'block';
  cursorFollower.style.display = 'block';

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
      cursorFollower.style.left = e.clientX + 'px';
      cursorFollower.style.top = e.clientY + 'px';
    }, 80);
  });

  // Expand on hover
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.4)';
    });
    el.addEventListener('mouseleave', () => {
      cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });
}

// ====================
// NAVBAR
// ====================
const luxNav = document.getElementById('luxNav');
const luxHamburger = document.getElementById('luxHamburger');
const luxDrawer = document.getElementById('luxDrawer');

// Scroll behavior
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    luxNav.classList.add('scrolled');
  } else {
    luxNav.classList.remove('scrolled');
  }

  lastScroll = currentScroll;
}, { passive: true });

// Mobile menu
if (luxHamburger && luxDrawer) {
  luxHamburger.addEventListener('click', () => {
    const isOpen = luxDrawer.classList.toggle('open');
    luxHamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  luxDrawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      luxDrawer.classList.remove('open');
      luxHamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ====================
// REVEAL ANIMATIONS
// ====================
function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal-fade');
  if (!reveals.length) return;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => revealObserver.observe(el));
}

// ====================
// SEARCH TABS
// ====================
const searchTabs = document.querySelectorAll('.sf-tab');
searchTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    searchTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    updatePropertySearchLink();
  });
});

function updatePropertySearchLink() {
  const searchLink = document.getElementById('propertySearchSubmit');
  if (!searchLink) return;

  const params = new URLSearchParams();
  const location = document.getElementById('propertySearchLocation')?.value.trim();
  const category = document.getElementById('propertySearchCategory')?.value;
  const budget = document.getElementById('propertySearchBudget')?.value;
  const transaction = document.querySelector('.sf-tab.active')?.dataset.type;

  if (location) params.set('q', location);
  if (category) params.set('category', category);
  if (transaction === 'buy' || transaction === 'rent') {
    params.set('type', transaction === 'buy' ? 'sale' : 'rent');
  }
  if (transaction === 'land') params.set('category', 'land');
  if (budget) {
    const [minPrice, maxPrice] = budget.split('-');
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
  }

  const query = params.toString();
  searchLink.href = query ? `properties.html?${query}` : 'properties.html';
}

['propertySearchLocation', 'propertySearchCategory', 'propertySearchBudget'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', updatePropertySearchLink);
  document.getElementById(id)?.addEventListener('change', updatePropertySearchLink);
});
updatePropertySearchLink();

// ====================
// WISHLIST
// ====================
function initWishlist() {
  const wishBtns = document.querySelectorAll('.feat-card__wish');
  
  wishBtns.forEach(btn => {
    const id = btn.dataset.id;
    if (!id) return;
    
    // Check if already liked
    const saved = JSON.parse(localStorage.getItem('lagosrealty_wishlist') || '[]');
    if (saved.includes(id)) {
      btn.classList.add('liked');
      btn.querySelector('i').classList.remove('far');
      btn.querySelector('i').classList.add('fas');
    }

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const wishlist = JSON.parse(localStorage.getItem('lagosrealty_wishlist') || '[]');
      const idx = wishlist.indexOf(id);
      
      if (idx === -1) {
        wishlist.push(id);
        btn.classList.add('liked');
        btn.querySelector('i').classList.remove('far');
        btn.querySelector('i').classList.add('fas');
        showToast('Added to wishlist');
      } else {
        wishlist.splice(idx, 1);
        btn.classList.remove('liked');
        btn.querySelector('i').classList.remove('fas');
        btn.querySelector('i').classList.add('far');
        showToast('Removed from wishlist');
      }
      
      localStorage.setItem('lagosrealty_wishlist', JSON.stringify(wishlist));
    });
  });
}

// ====================
// LOCATIONS HORIZONTAL SCROLL
// ====================
const locReel = document.getElementById('locReel');
const locPrev = document.getElementById('locPrev');
const locNext = document.getElementById('locNext');

if (locReel && locPrev && locNext) {
  locPrev.addEventListener('click', () => {
    locReel.scrollBy({ left: -420, behavior: 'smooth' });
  });

  locNext.addEventListener('click', () => {
    locReel.scrollBy({ left: 420, behavior: 'smooth' });
  });
}

// ====================
// TESTIMONIALS SLIDER
// ====================
let currentTestiSlide = 0;
const testiSlides = document.querySelectorAll('.testi-slide');
const testiDots = document.querySelectorAll('.testi-dot');
const testiPrev = document.querySelector('.testi-prev');
const testiNext = document.querySelector('.testi-next');

function showTestiSlide(index) {
  testiSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  testiDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

if (testiSlides.length) {
  testiDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      currentTestiSlide = i;
      showTestiSlide(currentTestiSlide);
    });
  });

  if (testiPrev) {
    testiPrev.addEventListener('click', () => {
      currentTestiSlide = (currentTestiSlide - 1 + testiSlides.length) % testiSlides.length;
      showTestiSlide(currentTestiSlide);
    });
  }

  if (testiNext) {
    testiNext.addEventListener('click', () => {
      currentTestiSlide = (currentTestiSlide + 1) % testiSlides.length;
      showTestiSlide(currentTestiSlide);
    });
  }

  // Auto-rotate
  setInterval(() => {
    currentTestiSlide = (currentTestiSlide + 1) % testiSlides.length;
    showTestiSlide(currentTestiSlide);
  }, 7000);
}

// ====================
// SCROLL TO TOP
// ====================
const scrollTop = document.getElementById('scrollTop');

if (scrollTop) {
  window.addEventListener('scroll', () => {
    scrollTop.classList.toggle('visible', window.pageYOffset > 500);
  }, { passive: true });

  scrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ====================
// TOAST NOTIFICATION
// ====================
function showToast(message, duration = 2500) {
  let toast = document.getElementById('luxToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'luxToast';
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: var(--lux-dark);
      color: var(--lux-white);
      padding: 1rem 1.75rem;
      border-radius: 2px;
      font-size: 0.875rem;
      font-weight: 500;
      box-shadow: 0 20px 40px rgba(0,0,0,0.2);
      z-index: 9999;
      transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      border-left: 3px solid var(--lux-gold);
    `;
    document.body.appendChild(toast);
  }
  
  toast.textContent = message;
  toast.style.transform = 'translateX(-50%) translateY(0)';
  
  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(100px)';
  }, duration);
}

// ====================
// SMOOTH ANCHOR SCROLL
// ====================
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

// ====================
// INIT ALL
// ====================
document.addEventListener('DOMContentLoaded', () => {
  initRevealAnimations();
  initWishlist();
});

// ====================
// PARALLAX SCROLL (SUBTLE)
// ====================
const heroBg = document.getElementById('heroBg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
  }, { passive: true });
}
