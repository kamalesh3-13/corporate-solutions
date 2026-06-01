// ==============================
// PRELOADER
// ==============================
window.addEventListener('load', function () {
  setTimeout(function () {
    var preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
    }
  }, 2200);
});

// ==============================
// HAMBURGER MENU
// ==============================
var hamburger = document.getElementById('hamburger');
var mainNav = document.getElementById('mainNav');

if (hamburger && mainNav) {
  hamburger.addEventListener('click', function () {
    mainNav.classList.toggle('open');
    hamburger.classList.toggle('open');
  });
}

function closeMenu() {
  if (mainNav) mainNav.classList.remove('open');
  if (hamburger) hamburger.classList.remove('open');
}

// Close menu when clicking outside
document.addEventListener('click', function (e) {
  if (mainNav && hamburger) {
    if (!mainNav.contains(e.target) && !hamburger.contains(e.target)) {
      mainNav.classList.remove('open');
      hamburger.classList.remove('open');
    }
  }
});

// ==============================
// SMOOTH SCROLL TO SECTION
// ==============================
function scrollToSection(id) {
  var el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

// ==============================
// 404 REDIRECT
// ==============================
function go404() {
  window.location.href = '404.html';
}

// ==============================
// SCROLL REVEAL - simple fade in
// ==============================
function revealOnScroll() {
  var cards = document.querySelectorAll('.card, .team-card, .testimonial-card, .service-row');
  cards.forEach(function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.style.opacity = '1';
      el.style.transform = el.style.transform || 'translateY(0)';
    }
  });
}

// Initialize cards with hidden state
document.addEventListener('DOMContentLoaded', function () {
  var cards = document.querySelectorAll('.card, .team-card, .testimonial-card, .service-row');
  cards.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  revealOnScroll();
});

window.addEventListener('scroll', revealOnScroll);
