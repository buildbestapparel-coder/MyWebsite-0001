/* ===============================
   BUILD BEST APPAREL WEBSITE JS
   Clean, simple, and easy to edit.
================================= */

// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

// Close mobile menu when clicking a navigation link
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
  });
});

// FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) otherItem.classList.remove('active');
    });

    item.classList.toggle('active');
  });
});

// Scroll reveal animation using Intersection Observer
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
});

revealElements.forEach((element) => revealObserver.observe(element));

// Automatically update footer year
const currentYear = document.getElementById('currentYear');
currentYear.textContent = new Date().getFullYear();
