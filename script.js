// ═════════════════════════════════════════════════════════════════════
// BASANT ADEL EISSA — BESPOKE CRAFT PORTFOLIO SCRIPT
// Inspirations: Mobbin, Pinterest, Cosmos
// Features: Category Filters, One-Click Clipboard Copy, EmailJS, Sticky Nav
// ═════════════════════════════════════════════════════════════════════

// ─── 1. Sticky Header & Active Scrollspy Navigation ───
const header = document.querySelector('.header');
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('header nav a');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  if (header) {
    header.classList.toggle('sticky', window.scrollY > 40);
  }

  // Active section tracking
  let currentSectionId = '';
  sections.forEach((sec) => {
    const secTop = sec.offsetTop - 180;
    const secHeight = sec.offsetHeight;
    if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
      currentSectionId = sec.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSectionId}`) {
      link.classList.add('active');
    }
  });
});

// Mobile Drawer
if (menuIcon && navbar) {
  menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuIcon.classList.remove('bx-x');
      navbar.classList.remove('active');
    });
  });
}

// ─── 2. Mobbin-Style Category Filter Tray ───
document.addEventListener('DOMContentLoaded', () => {
  const pillTabs = document.querySelectorAll('.pill-tab');
  const caseCards = document.querySelectorAll('.case-card');

  pillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      pillTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');

      caseCards.forEach((card) => {
        const category = card.getAttribute('data-category') || '';
        if (filterValue === 'all' || category.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 40);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});

// ─── 3. One-Click Copy Email with Delightful Toast ───
const copyEmailTrigger = document.getElementById('copy-email-trigger');
const toastNotice = document.getElementById('toast-notice');

if (copyEmailTrigger && toastNotice) {
  copyEmailTrigger.addEventListener('click', async () => {
    const emailToCopy = 'basantadeleissa@gmail.com';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(emailToCopy);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = emailToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      toastNotice.classList.add('show');
      setTimeout(() => {
        toastNotice.classList.remove('show');
      }, 2600);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  });
}
