/* ════════════════════════════════════════════════════
   FOODIE HEAVEN — script.js
   Clean, commented, beginner-friendly JavaScript
════════════════════════════════════════════════════ */

/* ─────────────────────────────────────
   1. INIT ON DOM READY
───────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initAOS();
  initNavbar();
  initScrollTop();
  initThemeToggle();
  initMenuFilter();
  initContactForm();
  initOrderModal();
  initQtyControl();
  initSmoothScroll();
  setMinDate();
});

/* ─────────────────────────────────────
   2. LOADER
───────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Hide loader after page + images settle (min 1.5s for style)
  const hide = () => loader.classList.add('hidden');

  if (document.readyState === 'complete') {
    setTimeout(hide, 1500);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 1500));
  }
}

/* ─────────────────────────────────────
   3. AOS (Animate On Scroll)
───────────────────────────────────── */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }
}

/* ─────────────────────────────────────
   4. NAVBAR — shrink on scroll + active link
───────────────────────────────────── */
function initNavbar() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  // Change navbar appearance on scroll
  const handleScroll = () => {
    if (window.scrollY > 80) {
      nav.style.padding = '.4rem 0';
      nav.style.boxShadow = '0 2px 30px rgba(0,0,0,0.4)';
    } else {
      nav.style.padding = '.75rem 0';
      nav.style.boxShadow = 'none';
    }
    updateActiveLink();
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // Highlight active nav link based on scroll position
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id], div[id="home"]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    let current = '';

    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  // Close mobile menu when a link is clicked
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navCollapse = document.getElementById('navMenu');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });
}

/* ─────────────────────────────────────
   5. SCROLL-TO-TOP BUTTON
───────────────────────────────────── */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─────────────────────────────────────
   6. DARK / LIGHT THEME TOGGLE
───────────────────────────────────── */
function initThemeToggle() {
  const btn  = document.getElementById('themeToggle');
  const root = document.documentElement;

  // Load saved preference
  const saved = localStorage.getItem('fh-theme') || 'dark';
  root.setAttribute('data-theme', saved);
  updateIcon(saved);

  btn?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('fh-theme', next);
    updateIcon(next);
  });

  function updateIcon(theme) {
    if (!btn) return;
    btn.innerHTML = theme === 'dark'
      ? '<i class="bi bi-sun-fill"></i>'
      : '<i class="bi bi-moon-stars-fill"></i>';
    btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }
}

/* ─────────────────────────────────────
   7. MENU FILTER TABS
───────────────────────────────────── */
function initMenuFilter() {
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const menuItems = document.querySelectorAll('.menu-item');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active tab
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      menuItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;

        if (show) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeInUp .4s ease both';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

/* ─────────────────────────────────────
   8. CONTACT / RESERVATION FORM
───────────────────────────────────── */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    if (!validateForm(form)) return;

    // Simulate sending (in production: replace with fetch/API call)
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending…';

    setTimeout(() => {
      form.classList.add('d-none');
      success.classList.remove('d-none');
    }, 1500);
  });
}

/**
 * Simple form validator — marks Bootstrap invalid classes
 * @param {HTMLFormElement} form
 * @returns {boolean} isValid
 */
function validateForm(form) {
  let isValid = true;

  const required = form.querySelectorAll('[required]');
  required.forEach(field => {
    if (!field.value.trim()) {
      field.classList.add('is-invalid');
      isValid = false;
    } else {
      field.classList.remove('is-invalid');
      field.classList.add('is-valid');
    }

    // Email-specific check
    if (field.type === 'email' && field.value) {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(field.value)) {
        field.classList.add('is-invalid');
        isValid = false;
      }
    }

    // Phone-specific check
    if (field.type === 'tel' && field.value) {
      const telRe = /^[0-9+\s\-]{7,15}$/;
      if (!telRe.test(field.value)) {
        field.classList.add('is-invalid');
        isValid = false;
      }
    }
  });

  return isValid;
}

/* ─────────────────────────────────────
   9. ORDER MODAL
───────────────────────────────────── */
function initOrderModal() {
  const submitBtn = document.getElementById('submitOrder');
  const form      = document.getElementById('orderForm');
  const success   = document.getElementById('orderSuccess');

  if (!submitBtn) return;

  submitBtn.addEventListener('click', () => {
    if (!form) return;

    // Basic validation
    const name = document.getElementById('oName');
    const item = document.getElementById('oItem');
    const addr = document.getElementById('oAddr');
    let valid  = true;

    [name, item, addr].forEach(field => {
      if (!field?.value.trim()) {
        field?.classList.add('is-invalid');
        valid = false;
      } else {
        field?.classList.remove('is-invalid');
      }
    });

    if (!valid) return;

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Placing Order…';

    setTimeout(() => {
      form.classList.add('d-none');
      success.classList.remove('d-none');
      submitBtn.classList.add('d-none');

      // Reset form after modal close
      const modalEl = document.getElementById('orderModal');
      modalEl?.addEventListener('hidden.bs.modal', () => {
        form.classList.remove('d-none');
        success.classList.add('d-none');
        submitBtn.classList.remove('d-none');
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Confirm Order <i class="bi bi-bag-check-fill ms-1"></i>';
        form.reset();
        document.getElementById('oQty').value = 1;
      }, { once: true });
    }, 1800);
  });
}

/* ─────────────────────────────────────
   10. QUANTITY +/- CONTROL
───────────────────────────────────── */
function initQtyControl() {
  const qtyInput = document.getElementById('oQty');
  const minus    = document.getElementById('qtyMinus');
  const plus     = document.getElementById('qtyPlus');

  minus?.addEventListener('click', () => {
    const val = parseInt(qtyInput.value, 10);
    if (val > 1) qtyInput.value = val - 1;
  });

  plus?.addEventListener('click', () => {
    const val = parseInt(qtyInput.value, 10);
    if (val < 20) qtyInput.value = val + 1;
  });
}

/* ─────────────────────────────────────
   11. SMOOTH SCROLL for anchor links
───────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ─────────────────────────────────────
   12. MIN DATE for reservation input
───────────────────────────────────── */
function setMinDate() {
  const dateInput = document.getElementById('cDate');
  if (!dateInput) return;
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

/* ─────────────────────────────────────
   13. ADD TO ORDER (from menu cards)
   Called inline from card buttons
───────────────────────────────────── */
function addToOrder(foodName, price) {
  // Pre-fill modal with the selected item
  const itemSelect = document.getElementById('oItem');
  if (itemSelect) {
    // Find matching option (partial match)
    for (let i = 0; i < itemSelect.options.length; i++) {
      if (itemSelect.options[i].text.includes(foodName)) {
        itemSelect.selectedIndex = i;
        break;
      }
    }
  }

  // Show toast notification
  const toastEl  = document.getElementById('cartToast');
  const toastMsg = document.getElementById('toastMsg');
  if (toastMsg) toastMsg.textContent = `${foodName} added — open order to confirm!`;
  if (toastEl) {
    const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
    toast.show();
  }

  // Open the order modal
  const modalEl = document.getElementById('orderModal');
  if (modalEl) {
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}

/* ─────────────────────────────────────
   14. LIVE INPUT VALIDATION (contact form)
   Clears invalid state when user types
───────────────────────────────────── */
document.querySelectorAll('.custom-input').forEach(input => {
  input.addEventListener('input', () => {
    if (input.value.trim()) {
      input.classList.remove('is-invalid');
    }
  });
});

/* ─────────────────────────────────────
   15. GALLERY LIGHTBOX (simple version)
───────────────────────────────────── */
(function initGalleryLightbox() {
  const items = document.querySelectorAll('.gal-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;

      // Create overlay
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed;inset:0;z-index:9999;
        background:rgba(0,0,0,0.92);
        display:flex;align-items:center;justify-content:center;
        cursor:zoom-out;animation:fadeInLb .3s ease;
      `;

      const style = document.createElement('style');
      style.textContent = `@keyframes fadeInLb{from{opacity:0}to{opacity:1}}`;
      document.head.appendChild(style);

      const bigImg = document.createElement('img');
      bigImg.src = img.src;
      bigImg.style.cssText = 'max-width:90vw;max-height:90vh;border-radius:12px;box-shadow:0 20px 80px rgba(0,0,0,0.8);';

      overlay.appendChild(bigImg);
      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';

      overlay.addEventListener('click', () => {
        overlay.remove();
        style.remove();
        document.body.style.overflow = '';
      });
    });
  });
})();