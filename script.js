(function () {
  'use strict';

  // Navbar scroll
  const navbar = document.getElementById('navbar');
  const urgencyBar = document.getElementById('urgency-bar');

  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
  }

  // Urgency bar & timer
  const urgencyTimer = document.getElementById('urgency-timer');
  const urgencyClose = document.getElementById('urgency-close');
  let urgencyDismissed = sessionStorage.getItem('urgencyDismissed') === '1';

  function initUrgencyBar() {
    if (urgencyDismissed || !urgencyBar) return;

    setTimeout(() => {
      urgencyBar.classList.add('visible');
      document.body.classList.add('urgency-visible');
    }, 1500);
  }

  if (urgencyClose) {
    urgencyClose.addEventListener('click', () => {
      urgencyBar.classList.remove('visible');
      document.body.classList.remove('urgency-visible');
      sessionStorage.setItem('urgencyDismissed', '1');
      urgencyDismissed = true;
    });
  }

  // Countdown to end of day (resets daily)
  function updateUrgencyTimer() {
    if (!urgencyTimer) return;
    const now = new Date();
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    let diff = end - now;
    if (diff < 0) diff = 0;

    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    urgencyTimer.textContent = [
      String(h).padStart(2, '0'),
      String(m).padStart(2, '0'),
      String(s).padStart(2, '0'),
    ].join(':');
  }

  updateUrgencyTimer();
  setInterval(updateUrgencyTimer, 1000);
  initUrgencyBar();

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // Counter animation
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else {
        el.textContent = target;
        if (el.hasAttribute('data-suffix')) el.textContent += el.getAttribute('data-suffix');
      }
    }

    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      if (countersAnimated) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countersAnimated = true;
          counters.forEach(animateCounter);
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  const resultsSection = document.getElementById('results');
  if (resultsSection) counterObserver.observe(resultsSection);

  // Testimonials carousel
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');

  if (track && dotsContainer) {
    const cards = track.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let autoplayInterval;

    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `ביקורת ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.carousel-dot');

    function getOffset() {
      const card = cards[0];
      if (!card) return 0;
      const gap = 24;
      return currentIndex * (card.offsetWidth + gap);
    }

    function goTo(index) {
      currentIndex = ((index % cards.length) + cards.length) % cards.length;
      track.style.transform = `translateX(-${getOffset()}px)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    }

    function next() {
      goTo(currentIndex + 1);
    }

    function prev() {
      goTo(currentIndex - 1);
    }

    if (prevBtn) prevBtn.addEventListener('click', prev);
    if (nextBtn) nextBtn.addEventListener('click', next);

    function startAutoplay() {
      autoplayInterval = setInterval(next, 5000);
    }

    function stopAutoplay() {
      clearInterval(autoplayInterval);
    }

    track.parentElement.addEventListener('mouseenter', stopAutoplay);
    track.parentElement.addEventListener('mouseleave', startAutoplay);

    window.addEventListener('resize', () => goTo(currentIndex));
    startAutoplay();
  }

  // Contact form
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 3500);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('תודה! ההודעה נשלחה בהצלחה — אחזור אלייך בקרוב.');
      contactForm.reset();
    });
  }

  // Lead popup
  const leadPopup = document.getElementById('lead-popup');
  const popupClose = document.getElementById('popup-close');
  const popupOverlay = document.getElementById('popup-overlay');
  const popupForm = document.getElementById('popup-form');
  let popupShown = sessionStorage.getItem('popupShown') === '1';

  function openPopup() {
    if (popupShown || !leadPopup) return;
    leadPopup.classList.add('visible');
    popupShown = true;
    sessionStorage.setItem('popupShown', '1');
  }

  function closePopup() {
    if (leadPopup) leadPopup.classList.remove('visible');
  }

  if (!popupShown) {
    setTimeout(openPopup, 8000);
  }

  if (popupClose) popupClose.addEventListener('click', closePopup);
  if (popupOverlay) popupOverlay.addEventListener('click', closePopup);

  if (popupForm) {
    popupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closePopup();
      showToast('תודה! נחזור אלייך בהקדם.');
      popupForm.reset();
    });
  }

  // FAQ – only one open at a time (optional polish)
  document.querySelectorAll('.faq-item').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        document.querySelectorAll('.faq-item').forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });
})();
