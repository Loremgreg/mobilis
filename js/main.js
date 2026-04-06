/* ============================================
   MAIN.JS — Mobilis Physio
   Navigation, FAQ accordion, smooth scroll,
   scroll animations, form validation
   ============================================ */

(function () {
  'use strict';

  /* -----------------------------------------
     1. NAVIGATION — Sticky scroll effect
     ----------------------------------------- */
  const nav = document.querySelector('.nav');

  function handleNavScroll() {
    if (!nav) return;
    if (window.scrollY > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* -----------------------------------------
     2. HAMBURGER MENU — Mobile toggle
     ----------------------------------------- */
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile-menu');

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('nav--open');
      hamburger.setAttribute('aria-expanded', isOpen);
      hamburger.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Close mobile menu on link click
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('nav--open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Menü öffnen');
        document.body.style.overflow = '';
      });
    });
  }

  /* -----------------------------------------
     3. FAQ ACCORDION
     ----------------------------------------- */
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    if (!question || !answer) return;

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('faq__item--open');

      // Close all other items
      faqItems.forEach(function (otherItem) {
        if (otherItem !== item) {
          otherItem.classList.remove('faq__item--open');
          const otherQuestion = otherItem.querySelector('.faq__question');
          const otherAnswer = otherItem.querySelector('.faq__answer');
          if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
          if (otherAnswer) {
            otherAnswer.hidden = true;
            otherAnswer.style.maxHeight = '0';
          }
        }
      });

      // Toggle current item
      if (isOpen) {
        item.classList.remove('faq__item--open');
        question.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '0';
        setTimeout(function () { answer.hidden = true; }, 400);
      } else {
        item.classList.add('faq__item--open');
        question.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* -----------------------------------------
     4. SMOOTH SCROLL — Anchor links with nav offset
     ----------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = nav ? nav.offsetHeight : 70;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  /* -----------------------------------------
     5. SCROLL ANIMATIONS — IntersectionObserver
     ----------------------------------------- */
  const fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length > 0 && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* -----------------------------------------
     6. FORM VALIDATION — Contact form
     ----------------------------------------- */
  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Clear previous errors
      contactForm.querySelectorAll('.form-error').forEach(function (err) {
        err.remove();
      });
      contactForm.querySelectorAll('.input--error').forEach(function (el) {
        el.classList.remove('input--error');
      });

      var isValid = true;
      var requiredFields = contactForm.querySelectorAll('[required]');

      requiredFields.forEach(function (field) {
        if (field.type === 'checkbox' && !field.checked) {
          isValid = false;
          showError(field.closest('.checkbox-label') || field, 'Bitte bestätigen Sie die Datenschutzerklärung.');
        } else if (field.type === 'radio') {
          var radioGroup = contactForm.querySelectorAll('input[name="' + field.name + '"]');
          var checked = Array.from(radioGroup).some(function (r) { return r.checked; });
          if (!checked) {
            isValid = false;
            showError(field.closest('fieldset'), 'Bitte wählen Sie Ihren Versicherungsstatus.');
          }
        } else if (!field.value.trim()) {
          isValid = false;
          field.classList.add('input--error');
          showError(field, 'Dieses Feld ist erforderlich.');
        } else if (field.type === 'email' && !isValidEmail(field.value)) {
          isValid = false;
          field.classList.add('input--error');
          showError(field, 'Bitte geben Sie eine gültige E-Mail-Adresse ein.');
        }
      });

      if (isValid) {
        // Show success message
        var successMsg = document.createElement('div');
        successMsg.className = 'form-success';
        successMsg.style.cssText = 'padding: 1.5rem; background: var(--color-primary); color: var(--color-text-light); border-radius: var(--radius-md); margin-top: 1rem; text-align: center;';
        successMsg.textContent = 'Vielen Dank für Ihre Anfrage. Wir melden uns innerhalb von 24 Stunden bei Ihnen.';
        contactForm.appendChild(successMsg);
        contactForm.reset();
      }
    });
  }

  function showError(element, message) {
    var error = document.createElement('div');
    error.className = 'form-error';
    error.style.cssText = 'color: #c44; font-size: 0.8rem; margin-top: 0.25rem;';
    error.textContent = message;
    element.parentNode.insertBefore(error, element.nextSibling);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* -----------------------------------------
     7. ACTIVE NAV LINK — Highlight current page
     ----------------------------------------- */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .nav__mobile-menu a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

})();
