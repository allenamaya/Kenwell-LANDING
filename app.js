/**
 * Kenwell Insurance Agency - Interactive Landing Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // THEME CONTROLLER (LIGHT / DARK TOGGLE)
  // ==========================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  const sunIcon = `<svg class="theme-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>`;

  const moonIcon = `<svg class="theme-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>`;

  const updateToggleIcon = () => {
    if (document.documentElement.classList.contains('dark')) {
      themeToggleBtn.innerHTML = sunIcon;
    } else {
      themeToggleBtn.innerHTML = moonIcon;
    }
  };

  if (themeToggleBtn) {
    updateToggleIcon();

    themeToggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      
      try {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
      } catch (e) {
        console.warn('Storage preference could not be saved (blocked by browser).');
      }

      updateToggleIcon();
      
      themeToggleBtn.style.transform = 'scale(0.8) rotate(30deg)';
      setTimeout(() => {
        themeToggleBtn.style.transform = '';
      }, 150);
    });
  }

  // ==========================================
  // STICKY HEADER & SCROLL SPY
  // ==========================================
  const navbar = document.getElementById('navbar');
  const navLinksList = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  const handleScroll = () => {
    // 1. Sticky Navbar Class Toggle
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // 2. Navigation Link Scroll Spy
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // offset for sticky header
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinksList.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href').substring(1);
      if (href === currentSectionId || (currentSectionId === 'home' && href === '')) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial call to align state on page load


  // ==========================================
  // MOBILE MENU TOGGLE
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // Rotate/Change button character dynamically for premium feedback
    if (navLinks.classList.contains('open')) {
      menuToggle.innerHTML = '&times;'; // close cross symbol
    } else {
      menuToggle.innerHTML = '&#9776;'; // burger menu symbol
    }
  });

  // Close mobile menu when clicking a link
  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.innerHTML = '&#9776;';
    });
  });


  // ==========================================
  // ERP INTERACTIVE PREVIEW TABS
  // ==========================================
  const tabButtons = document.querySelectorAll('.demo-tab');
  const screenshots = document.querySelectorAll('.demo-screenshot');
  const contentBlocks = document.querySelectorAll('.demo-content-block');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');

      // 1. Update Active Button State
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // 2. Update Active Screenshot
      screenshots.forEach(img => {
        img.classList.remove('active');
        if (img.getAttribute('id') === `img-${targetTab}`) {
          img.classList.add('active');
        }
      });

      // 3. Update Active Content Detail Text
      contentBlocks.forEach(block => {
        block.classList.remove('active');
        if (block.getAttribute('id') === `content-${targetTab}`) {
          block.classList.add('active');
        }
      });
    });
  });


  // ==========================================
  // FAQ ACCORDIONS (EXPANDABLE)
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other FAQs for an accordion style effect
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
      });

      // Toggle current FAQ
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });


  // ==========================================
  // SCROLL REVEAL (INTERSECTION OBSERVER)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Stop observing once animated
        }
      });
    }, {
      root: null,
      threshold: 0.15, // trigger when 15% of element is visible
      rootMargin: '0px 0px -50px 0px' // offset bottom triggers slightly for premium pacing
    });

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => {
      el.classList.add('active');
    });
  }


  // ==========================================
  // SIGN UP FORM SUBMISSION INTERACTIVE STATE
  // ==========================================
  const signupForm = document.getElementById('signup-form');
  const signupFormContainer = document.getElementById('signup-form-container');
  const successContainer = document.getElementById('form-success');

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get values for visual reinforcement or analytical logging
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const agency = document.getElementById('agency').value;

      // Animate submit button to loading state
      const submitBtn = signupForm.querySelector('.signup-submit');
      const originalText = submitBtn.innerText;
      submitBtn.disabled = true;
      submitBtn.innerText = 'Creating Account...';
      submitBtn.style.opacity = '0.7';

      // Simulate network request to Kenwell auth registration
      setTimeout(() => {
        // Hide standard form elements with fade
        signupForm.style.transition = 'opacity 0.3s ease';
        signupForm.style.opacity = '0';
        
        setTimeout(() => {
          signupForm.style.display = 'none';
          
          // Show success container with fade in
          successContainer.style.display = 'flex';
          
          // Add details to success screen if needed
          const successDesc = successContainer.querySelector('p');
          successDesc.innerHTML = `We have sent a temporary login token and access instructions to <strong>${email}</strong> for <strong>${agency}</strong>.`;
        }, 300);

      }, 1500); // 1.5s delay for realistic premium dashboard feel
    });
  }

});
