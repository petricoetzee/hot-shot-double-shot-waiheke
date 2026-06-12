document.addEventListener('DOMContentLoaded', () => {
  /* ===== Nav: hamburger toggle ===== */
  const hamburger = document.querySelector('.nav__hamburger');
  const navLinks = document.querySelector('.nav__links');
  const navOverlay = document.querySelector('.nav__overlay');

  function closeNav() {
    navLinks?.classList.remove('open');
    navOverlay?.classList.remove('open');
    hamburger?.classList.remove('open');
  }

  hamburger?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
    navOverlay?.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  navOverlay?.addEventListener('click', closeNav);
  navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));

  /* ===== Nav: solid background on scroll ===== */
  const nav = document.querySelector('.nav');
  if (nav && nav.classList.contains('nav--transparent')) {
    const onScroll = () => {
      if (window.scrollY > 40) {
        nav.classList.remove('nav--transparent');
        nav.classList.add('nav--solid');
      } else {
        nav.classList.add('nav--transparent');
        nav.classList.remove('nav--solid');
      }
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  /* ===== Scroll reveal ===== */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ===== Smooth anchor scroll ===== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ===== Gallery filter ===== */
  const filterBtns = document.querySelectorAll('.gallery-filter__btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* ===== Lightbox ===== */
  const lightbox = document.querySelector('.gallery-full');
  const lightboxImg = lightbox?.querySelector('img');
  const lightboxClose = lightbox?.querySelector('.gallery-full__close');
  const lightboxPrev = lightbox?.querySelector('.gallery-full__prev');
  const lightboxNext = lightbox?.querySelector('.gallery-full__next');

  let currentIndex = 0;
  let visibleItems = [];

  function refreshVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
  }

  function openLightbox(index) {
    refreshVisibleItems();
    currentIndex = index;
    showImage();
    lightbox.classList.add('open');
  }

  function showImage() {
    const item = visibleItems[currentIndex];
    if (!item || !lightboxImg) return;
    const img = item.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || 'Hot Shot & Double Shot — Waiheke Island';
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      refreshVisibleItems();
      const index = visibleItems.indexOf(item);
      openLightbox(index >= 0 ? index : 0);
    });
  });

  lightboxClose?.addEventListener('click', () => lightbox.classList.remove('open'));

  lightboxPrev?.addEventListener('click', () => {
    refreshVisibleItems();
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    showImage();
  });

  lightboxNext?.addEventListener('click', () => {
    refreshVisibleItems();
    currentIndex = (currentIndex + 1) % visibleItems.length;
    showImage();
  });

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') lightbox.classList.remove('open');
    if (e.key === 'ArrowLeft') lightboxPrev?.click();
    if (e.key === 'ArrowRight') lightboxNext?.click();
  });

  /* ===== Contact form ===== */
  const contactForm = document.querySelector('#contact-form');
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.querySelector('.form-status');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const formData = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        status.textContent = "Thanks! We'll get back to you soon.";
        status.className = 'form-status form-status--success';
        contactForm.reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (err) {
      status.textContent = 'Something went wrong — please email us directly at hello@hotshotdoubleshot.nz';
      status.className = 'form-status form-status--error';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
});
