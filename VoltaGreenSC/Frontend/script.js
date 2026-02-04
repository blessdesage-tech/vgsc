/* ============================
   NAVBAR — STICKY SHRINK EFFECT
   ============================ */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.classList.add('shrink');
  } else {
    navbar.classList.remove('shrink');
  }
});

/* ============================
   MOBILE MENU (Hamburger)
   ============================ */
const menuBtn = document.querySelector('.menu-btn');
const mobileNav = document.querySelector('.nav-links');

if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
    menuBtn.classList.toggle('active');
  });

  /* Close menu when clicking a link (optional but nice) */
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
      menuBtn.classList.remove('active');
    });
  });
}

/* ============================
   SCROLL REVEAL ANIMATIONS
   (smooth fade-up on scroll using Intersection Observer)
   ============================ */
const revealElements = document.querySelectorAll('.reveal');

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Stop observing once revealed
    }
  });
}, observerOptions);

revealElements.forEach(el => observer.observe(el));
