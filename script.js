document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
 const togglebtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

// 1. Function to update the button's icon based on the theme
function updateIcon(theme) {
  if (theme === 'dark') {
    togglebtn.textContent = '🌙'; 
  } else {
    togglebtn.textContent = '☀️'; 
  }
}

// 2. Check saved theme on load and set the correct icon
if (currentTheme) {
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateIcon(currentTheme);
}

// 3. Listen for clicks and swap both theme and icon
togglebtn.addEventListener('click', () => {
  let theme = document.documentElement.getAttribute('data-theme');
  
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');  
    updateIcon('light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark'); 
    updateIcon('dark');
  }
});
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking a nav link
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('active');
      });
    });
  }

  // 2. Scroll Reveal Animation using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // 3. Scroll to Top Button & Header Shadow on Scroll
  const scrollTopBtn = document.getElementById('scrollTop');
  const siteHeader = document.querySelector('.site-header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      if (scrollTopBtn) scrollTopBtn.classList.add('visible');
    } else {
      if (scrollTopBtn) scrollTopBtn.classList.remove('visible');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 4. Contact Form Validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      const formStatus = document.getElementById('formStatus');

      let isValid = true;

      // Simple validation checks
      if (!name.value.trim()) {
        document.getElementById('nameError').textContent = 'Please enter your name.';
        isValid = false;
      } else {
        document.getElementById('nameError').textContent = '';
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailRegex.test(email.value)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address.';
        isValid = false;
      } else {
        document.getElementById('emailError').textContent = '';
      }

      if (!message.value.trim()) {
        document.getElementById('messageError').textContent = 'Please type a message.';
        isValid = false;
      } else {
        document.getElementById('messageError').textContent = '';
      }

      if (isValid) {
        formStatus.style.color = 'var(--success)';
        formStatus.textContent = 'Thank you! Your message has been sent successfully.';
        contactForm.reset();
        setTimeout(() => {
          formStatus.textContent = '';
        }, 5000);
      } else {
        formStatus.style.color = 'var(--error)';
        formStatus.textContent = 'Please fix the errors above before submitting.';
      }
    });
  }

  // 5. Dynamic Footer Year
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}); 