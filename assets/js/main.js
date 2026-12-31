/* ==========================================================================
   JP&JN Tours and Travels — 141st Canton Fair China 2027
   GSAP Scroll Animations & Booking Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar scroll state
  const navbar = document.getElementById('mainNavbar');
  const toggleNavbarScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  toggleNavbarScroll();
  window.addEventListener('scroll', toggleNavbarScroll, { passive: true });

  // 1b. Fullscreen mobile/tablet navmenu open & close with smooth slide/fade animation
  const navbarCollapseEl = document.getElementById('navbarContent');
  const mobileOpenBtn = document.getElementById('mobileNavOpenBtn');
  const mobileCloseBtn = document.getElementById('mobileNavCloseBtn');

  let mobileCloseTimer = null;

  const openMobileMenu = () => {
    if (!navbarCollapseEl) return;
    if (mobileCloseTimer) {
      clearTimeout(mobileCloseTimer);
      mobileCloseTimer = null;
    }
    if (navbar) navbar.classList.add('mobile-menu-open');
    navbarCollapseEl.classList.add('is-open');
    if (mobileOpenBtn) mobileOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    if (!navbarCollapseEl) return;
    navbarCollapseEl.classList.remove('is-open');
    if (mobileOpenBtn) mobileOpenBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (navbar) {
      mobileCloseTimer = setTimeout(() => {
        if (!navbarCollapseEl.classList.contains('is-open')) {
          navbar.classList.remove('mobile-menu-open');
        }
      }, 380);
    }
  };

  if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', openMobileMenu);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileMenu);

  if (navbarCollapseEl) {
    navbarCollapseEl.querySelectorAll('.nav-link, .mobile-nav-brand, [data-bs-toggle="modal"]').forEach((item) => {
      item.addEventListener('click', closeMobileMenu);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navbarCollapseEl && navbarCollapseEl.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });

  // 2. Hero Quick Callback Form -> WhatsApp Package Detail
  const quickForm = document.getElementById('quickCallbackForm');
  const quickSuccess = document.getElementById('quickCallbackSuccess');
  if (quickForm) {
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('cbName')?.value || '').trim();
      const phone = (document.getElementById('cbPhone')?.value || '').trim();
      const city = (document.getElementById('cbCity')?.value || '').trim();
      const phase = document.getElementById('cbPhase')?.value || '';

      const msg = `Hello JP&JN Tours and Travels, I would like details for the 141st Canton Fair 2027 packages.%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ACity/Town: ${encodeURIComponent(city)}%0AFair Phase: ${encodeURIComponent(phase)}`;
      window.open(`https://wa.me/919875323585?text=${msg}`, '_blank', 'noopener,noreferrer');

      if (quickSuccess) quickSuccess.classList.remove('d-none');
      quickForm.reset();
    });
  }

  // 3. Booking Modal Pre-fill & Submit
  const bookModal = document.getElementById('bookTourModal');
  if (bookModal) {
    bookModal.addEventListener('show.bs.modal', (event) => {
      const trigger = event.relatedTarget;
      const pkg = trigger ? trigger.getAttribute('data-package') : '';
      const pkgInput = document.getElementById('bkPackage');
      const form = document.getElementById('tourBookingForm');
      const success = document.getElementById('bookingSuccess');

      if (success) success.classList.add('d-none');
      if (form) form.classList.remove('d-none');
      if (pkgInput && pkg) pkgInput.value = pkg;
    });
  }

  const bookingForm = document.getElementById('tourBookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      bookingForm.classList.add('d-none');
      const success = document.getElementById('bookingSuccess');
      if (success) success.classList.remove('d-none');
    });
  }

  // 4. GSAP Scroll Animations
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.gs-reveal').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    });

    const animateGroup = (selector) => {
      const items = gsap.utils.toArray(selector);
      if (!items.length) return;
      gsap.from(items, {
        scrollTrigger: { trigger: items[0], start: 'top 86%', once: true },
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    };

    animateGroup('.gs-stat');
    animateGroup('.gs-bento');
    animateGroup('.gs-card');

    // Animated Counters
    document.querySelectorAll('.counter').forEach((el) => {
      const target = parseFloat(el.dataset.target || '0');
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };

      gsap.to(obj, {
        val: target,
        duration: 1.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => {
          if (decimals > 0) {
            el.textContent = `${prefix}${obj.val.toFixed(decimals)}${suffix}`;
          } else {
            el.textContent = `${prefix}${Math.round(obj.val).toLocaleString()}${suffix}`;
          }
        },
      });
    });
  }
});
