/* Small and deliberate — a portfolio page does not need a framework.
   Three jobs only: the mobile menu, the footer year, and closing the
   menu after a link is tapped. */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- 1. Mobile menu toggle ---- */
  const toggle = document.querySelector('.nav-toggle');
  const nav    = document.querySelector('#primary-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      // aria-expanded tells screen readers whether the menu is open.
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    /* ---- 2. Close the menu after tapping a link ---- */
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- 3. Footer year, so you never have to update it ---- */
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

});
