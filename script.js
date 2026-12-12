/* =====================================================================
   PORTFOLIO MUHAMAD IBNU WIJAYA — script.js
   Vanilla JavaScript, tanpa library. Berjalan langsung di browser
   dan kompatibel dengan GitHub Pages.
   ---------------------------------------------------------------------
   Fitur:
   1.  Loading animation
   2.  Dark / light mode toggle
   3.  Responsive mobile navigation (hamburger)
   4.  Smooth scrolling + penanganan link placeholder
   5.  Sticky navbar, progress bar, back to top, active nav indicator
   6.  Scroll reveal animation
   7.  Validasi form kontak + pengiriman lewat mailto
   8.  Fallback gambar
   9.  Copyright otomatis
   ===================================================================== */

(function () {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const THEME_KEY = 'miw-theme';

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  // Elemen dengan class .reveal disembunyikan dulu, lalu dimunculkan saat di-scroll.
  // Class ini dipasang oleh JavaScript, jadi tanpa JS semua konten tetap terlihat.
  root.classList.add('reveal-ready');

  /* -------------------------------------------------------------
     Helper: toast (notifikasi kecil di bawah layar)
     ------------------------------------------------------------- */
  let toastTimer = null;

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;

    toast.textContent = '';
    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-circle-info';
    icon.setAttribute('aria-hidden', 'true');
    const text = document.createElement('span');
    text.textContent = message;
    toast.append(icon, text);

    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 4200);
  }

  /* -------------------------------------------------------------
     Helper: link yang masih placeholder (belum diganti pemilik)
     Contoh: https://github.com/USERNAME atau emailanda@example.com
     ------------------------------------------------------------- */
  function isPlaceholderLink(href) {
    if (!href) return false;
    return href === '#' || /USERNAME/.test(href) || /example\.com/i.test(href);
  }

  /* =============================================================
     1. LOADING ANIMATION
     ============================================================= */
  function initPreloader(onDone) {
    const preloader = $('#preloader');
    const startTime = performance.now();
    const MIN_DURATION = 450;   // agar animasi tidak sekadar berkedip
    const MAX_DURATION = 3000;  // pengaman bila ada aset yang lambat
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;

      const wait = Math.max(0, MIN_DURATION - (performance.now() - startTime));
      setTimeout(() => {
        if (preloader) {
          preloader.classList.add('is-hidden');
          setTimeout(() => preloader.remove(), 700);
        }
        body.classList.add('is-loaded');
        onDone();
      }, wait);
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish, { once: true });
    }
    setTimeout(finish, MAX_DURATION);
  }

  /* =============================================================
     2. DARK / LIGHT MODE
     ============================================================= */
  function initTheme() {
    const button = $('#theme-toggle');
    const metaTheme = $('meta[name="theme-color"]');
    if (!button) return;

    const apply = (theme) => {
      root.setAttribute('data-theme', theme);
      const label = theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0a0f24' : '#f5f6fc');
    };

    apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

    button.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.classList.add('theme-transition');
      apply(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        /* Mode privat / storage diblokir: tema tetap berganti, hanya tidak tersimpan */
      }
      setTimeout(() => root.classList.remove('theme-transition'), 400);
    });
  }

  /* =============================================================
     3. RESPONSIVE MOBILE NAVIGATION
     ============================================================= */
  function initNavigation() {
    const navbar = $('#navbar');
    const toggle = $('#nav-toggle');
    const links = $$('.nav__link');
    const sections = links
      .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
      .filter(Boolean);
    const desktopQuery = window.matchMedia('(min-width: 1041px)');

    const isOpen = () => navbar.classList.contains('nav-open');

    const setOpen = (open) => {
      navbar.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    };

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    // Tutup menu dengan tombol Escape
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Tutup menu bila pengguna mengetuk di luar navbar
    document.addEventListener('click', (event) => {
      if (isOpen() && !navbar.contains(event.target)) setOpen(false);
    });

    // Tutup menu otomatis saat layar diperlebar ke ukuran desktop
    const onBreakpoint = (event) => { if (event.matches) setOpen(false); };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', onBreakpoint);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(onBreakpoint); // Safari lama
    }

    return { navbar, links, sections, close: () => setOpen(false) };
  }

  /* =============================================================
     4. SMOOTH SCROLLING + LINK PLACEHOLDER
     ============================================================= */
  function scrollToSection(target) {
    const navHeight = $('#navbar').offsetHeight;
    const top = target.id === 'home'
      ? 0
      : target.getBoundingClientRect().top + window.scrollY - navHeight + 1;

    window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });

    // Pindahkan fokus keyboard ke section tujuan (aksesibilitas)
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  function initLinks(nav) {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link) return;

      const href = link.getAttribute('href');

      // Link yang belum diisi pemilik website
      if (isPlaceholderLink(href)) {
        event.preventDefault();
        showToast('Tautan ini masih placeholder. Pemilik website perlu menggantinya di index.html.');
        return;
      }

      // Link ke section di halaman yang sama
      if (href.startsWith('#') && href.length > 1) {
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        event.preventDefault();
        nav.close();
        scrollToSection(target);
        if (history.replaceState) history.replaceState(null, '', href);
      }
    });
  }

  /* =============================================================
     5. STICKY NAVBAR, PROGRESS BAR, BACK TO TOP, ACTIVE NAV
     ============================================================= */
  function initScrollEffects(nav) {
    const progress = $('#scroll-progress');
    const backToTop = $('#back-to-top');
    let ticking = false;
    let currentId = '';

    const setActive = (id) => {
      if (id === currentId) return;
      currentId = id;
      nav.links.forEach((link) => {
        const isActive = link.getAttribute('href') === '#' + id;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const update = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = docHeight - window.innerHeight;

      // Navbar mendapat latar kaca setelah halaman di-scroll
      nav.navbar.classList.toggle('is-scrolled', scrollY > 16);

      // Progress bar di bagian paling atas
      if (progress) {
        const ratio = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;
        progress.style.transform = 'scaleX(' + ratio + ')';
      }

      // Tombol kembali ke atas
      if (backToTop) backToTop.classList.toggle('is-visible', scrollY > 560);

      // Active navigation indicator: section yang melewati 35% tinggi layar
      if (nav.sections.length) {
        const marker = scrollY + window.innerHeight * 0.35;
        let current = nav.sections[0];
        nav.sections.forEach((section) => {
          const sectionTop = section.getBoundingClientRect().top + scrollY;
          if (sectionTop <= marker) current = section;
        });
        // Di dasar halaman, section terakhir selalu aktif
        if (scrollY >= maxScroll - 4) current = nav.sections[nav.sections.length - 1];
        setActive(current.id);
      }

      ticking = false;
    };

    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        const home = $('#home');
        if (home) {
          if (!home.hasAttribute('tabindex')) home.setAttribute('tabindex', '-1');
          home.focus({ preventScroll: true });
        }
      });
    }
  }

  /* =============================================================
     6. SCROLL REVEAL ANIMATION
     ============================================================= */
  function initReveal() {
    const items = $$('.reveal');

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    items.forEach((item) => observer.observe(item));
  }

  /* =============================================================
     7. VALIDASI FORM KONTAK + MAILTO
     Website statis tidak punya server, jadi pesan dikirim lewat
     aplikasi email pengunjung. Pesan belum terkirim sampai pengunjung
     menekan tombol kirim di aplikasi email tersebut.
     ============================================================= */
  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;

    const status = $('#form-status');
    const counter = $('#message-count');
    const fields = {
      name: form.elements.namedItem('name'),
      email: form.elements.namedItem('email'),
      message: form.elements.namedItem('message')
    };
    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const rules = {
      name(value) {
        if (!value) return 'Nama wajib diisi.';
        if (value.length < 2) return 'Nama minimal 2 karakter.';
        return '';
      },
      email(value) {
        if (!value) return 'Email wajib diisi.';
        if (!EMAIL_PATTERN.test(value)) return 'Format email belum benar. Contoh: nama@gmail.com';
        return '';
      },
      message(value) {
        if (!value) return 'Pesan wajib diisi.';
        if (value.length < 10) return 'Pesan minimal 10 karakter (sekarang ' + value.length + ').';
        return '';
      }
    };

    const setStatus = (type, message) => {
      if (!status) return;
      const icons = { info: 'fa-circle-info', warning: 'fa-triangle-exclamation', error: 'fa-circle-exclamation' };
      status.textContent = '';
      const icon = document.createElement('i');
      icon.className = 'fa-solid ' + (icons[type] || icons.info);
      icon.setAttribute('aria-hidden', 'true');
      const text = document.createElement('span');
      text.textContent = message;
      status.append(icon, text);
      status.className = 'form-status is-visible is-' + type;
    };

    const clearStatus = () => {
      if (!status) return;
      status.className = 'form-status';
      status.textContent = '';
    };

    const validateField = (key) => {
      const input = fields[key];
      const value = input.value.trim();
      const message = rules[key](value);
      const wrapper = input.closest('.field');
      const errorEl = $('#' + input.id + '-error');

      wrapper.classList.toggle('has-error', Boolean(message));
      wrapper.classList.toggle('is-valid', !message && value !== '');
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (errorEl) errorEl.textContent = message;
      return !message;
    };

    const updateCounter = () => {
      if (!counter) return;
      const max = fields.message.getAttribute('maxlength') || 1000;
      counter.textContent = fields.message.value.length + '/' + max;
    };

    Object.keys(fields).forEach((key) => {
      const input = fields[key];

      // Validasi saat kolom ditinggalkan (jika sudah diisi)
      input.addEventListener('blur', () => {
        if (input.value.trim() !== '') validateField(key);
      });

      // Validasi langsung saat mengetik bila kolom sudah ditandai error
      input.addEventListener('input', () => {
        const wrapper = input.closest('.field');
        if (wrapper.classList.contains('has-error') || wrapper.classList.contains('is-valid')) {
          validateField(key);
        }
        if (key === 'message') updateCounter();
        clearStatus();
      });
    });

    updateCounter();

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const results = Object.keys(fields).map(validateField);
      if (results.includes(false)) {
        const firstInvalid = Object.values(fields).find((input) => input.getAttribute('aria-invalid') === 'true');
        if (firstInvalid) firstInvalid.focus();
        setStatus('error', 'Periksa kembali kolom yang ditandai merah, lalu tekan Kirim Pesan lagi.');
        return;
      }

      const recipient = (form.dataset.recipient || '').trim();
      if (!recipient || isPlaceholderLink(recipient)) {
        setStatus('warning', 'Isian form sudah benar, tetapi alamat email tujuan belum diatur. Pemilik website perlu mengganti nilai data-recipient pada form di index.html.');
        return;
      }

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const message = fields.message.value.trim();

      const subject = 'Pesan dari ' + name + ' melalui website portfolio';
      const bodyText =
        'Halo Muhamad Ibnu Wijaya,\n\n' +
        message + '\n\n' +
        '---\n' +
        'Nama: ' + name + '\n' +
        'Email: ' + email;

      const mailto = 'mailto:' + recipient +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(bodyText);

      window.location.href = mailto;

      setStatus('info', 'Aplikasi email Anda sedang dibuka dengan pesan yang sudah terisi. Pesan baru terkirim setelah Anda menekan tombol kirim di aplikasi tersebut. Jika tidak ada yang terbuka, kirim langsung ke ' + recipient + '.');
    });
  }

  /* =============================================================
     8. FALLBACK GAMBAR
     Bila file gambar tidak ditemukan, tampilkan placeholder gradient.
     ============================================================= */
  function initImageFallback() {
    $$('img[data-fallback]').forEach((img) => {
      const markFailed = () => {
        const wrapper = img.closest('.media');
        if (wrapper) wrapper.classList.add('img-failed');
      };
      img.addEventListener('error', markFailed, { once: true });
      // Gambar yang sudah gagal sebelum script ini berjalan
      if (img.complete && img.naturalWidth === 0) markFailed();
    });
  }

  /* =============================================================
     9. COPYRIGHT OTOMATIS
     ============================================================= */
  function initYear() {
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* =============================================================
     JALANKAN SEMUA FITUR
     ============================================================= */
  initTheme();
  const nav = initNavigation();
  initLinks(nav);
  initScrollEffects(nav);
  initContactForm();
  initImageFallback();
  initYear();
  initPreloader(initReveal);
})();
