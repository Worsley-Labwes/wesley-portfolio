// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
  });
});

// Loader
window.addEventListener('load', function() {
  const loader = document.getElementById('loader');
  const progressBar = document.getElementById('progressBar');
  const percentage = document.getElementById('percentage');
  
  let progress = 0;
  const interval = setInterval(() => {
    progress += 5;
    progressBar.style.width = progress + '%';
    percentage.textContent = progress + '%';
    
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
      }, 300);
    }
  }, 50);
});

// Theme Toggle
const themeBtn = document.getElementById('theme-btn');
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
  body.classList.add('dark-theme');
}

themeBtn.addEventListener('click', function() {
  body.classList.toggle('dark-theme');
  
  // Save theme preference
  const theme = body.classList.contains('dark-theme') ? 'dark' : 'light';
  localStorage.setItem('theme', theme);
});

// Menu Toggle for Mobile
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.neu-sidebar');

menuToggle.addEventListener('click', function() {
  menuToggle.classList.toggle('active');
  sidebar.classList.toggle('active');
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', function(e) {
  if (window.innerWidth <= 768) {
    if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
      menuToggle.classList.remove('active');
      sidebar.classList.remove('active');
    }
  }
});

// Navigation Active State
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.neu-link');

function setActiveNav() {
  const scrollY = window.pageYOffset;
  
  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', setActiveNav);

// Smooth scrolling for navigation links
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
      menuToggle.classList.remove('active');
      sidebar.classList.remove('active');
    }
  });
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scroll-top-btn');

window.addEventListener('scroll', function() {
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

scrollTopBtn.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Dynamic Text Animation
const dynamicText = document.getElementById('dynamic');
const texts = [
  'Building Digital Solutions',
  'Cloud Engineer',
  'Full-Stack Developer',
  'Tech Innovator',
  'Problem Solver'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 150;

function typeText() {
  const currentText = texts[textIndex];
  
  if (isDeleting) {
    dynamicText.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    dynamicText.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 150;
  }
  
  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    typingSpeed = 2000; // Pause at end
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    typingSpeed = 500; // Pause before typing new text
  }
  
  setTimeout(typeText, typingSpeed);
}

// Start typing animation
setTimeout(typeText, 1000);

// Particles.js Configuration
if (typeof tsParticles !== 'undefined') {
  tsParticles.load('tsparticles', {
    particles: {
      number: {
        value: 80,
        density: {
          enable: true,
          value_area: 800
        }
      },
      color: {
        value: '#667eea'
      },
      shape: {
        type: 'circle'
      },
      opacity: {
        value: 0.3,
        random: true
      },
      size: {
        value: 3,
        random: true
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: '#667eea',
        opacity: 0.2,
        width: 1
      },
      move: {
        enable: true,
        speed: 2,
        direction: 'none',
        random: false,
        straight: false,
        out_mode: 'out',
        bounce: false
      }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: {
          enable: true,
          mode: 'grab'
        },
        onclick: {
          enable: true,
          mode: 'push'
        },
        resize: true
      },
      modes: {
        grab: {
          distance: 140,
          line_linked: {
            opacity: 0.5
          }
        },
        push: {
          particles_nb: 4
        }
      }
    },
    retina_detect: true
  });
}

// Project Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    // Remove active class from all buttons
    filterBtns.forEach(b => b.classList.remove('active'));
    
    // Add active class to clicked button
    this.classList.add('active');
    
    const filterValue = this.getAttribute('data-filter');
    
    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      
      if (filterValue === 'all' || category.includes(filterValue)) {
        card.classList.remove('hidden');
        // Add animation
        card.style.animation = 'fadeIn 0.5s ease';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const charCount = document.getElementById('charCount');
const toast = document.getElementById('toast');

// Character counter for message
messageInput.addEventListener('input', function() {
  const count = this.value.length;
  charCount.textContent = `${count} / 1000`;
  
  if (count > 900) {
    charCount.style.color = '#ef4444';
  } else {
    charCount.style.color = 'var(--text-secondary)';
  }
});

// Form validation
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showError(input, errorId, message) {
  const formGroup = input.parentElement;
  const errorElement = document.getElementById(errorId);
  formGroup.classList.add('error');
  errorElement.textContent = message;
}

function clearError(input, errorId) {
  const formGroup = input.parentElement;
  formGroup.classList.remove('error');
}

// Real-time validation
nameInput.addEventListener('blur', function() {
  if (this.value.trim() === '') {
    showError(this, 'nameError', 'Please enter your name');
  } else {
    clearError(this, 'nameError');
  }
});

emailInput.addEventListener('blur', function() {
  if (this.value.trim() === '') {
    showError(this, 'emailError', 'Please enter your email');
  } else if (!validateEmail(this.value)) {
    showError(this, 'emailError', 'Please enter a valid email');
  } else {
    clearError(this, 'emailError');
  }
});

subjectInput.addEventListener('blur', function() {
  if (this.value.trim() === '') {
    showError(this, 'subjectError', 'Please enter a subject');
  } else {
    clearError(this, 'subjectError');
  }
});

messageInput.addEventListener('blur', function() {
  if (this.value.trim() === '') {
    showError(this, 'messageError', 'Please enter your message');
  } else if (this.value.trim().length < 10) {
    showError(this, 'messageError', 'Message must be at least 10 characters');
  } else {
    clearError(this, 'messageError');
  }
});

// Form submission
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Validate all fields
  let isValid = true;
  
  if (nameInput.value.trim() === '') {
    showError(nameInput, 'nameError', 'Please enter your name');
    isValid = false;
  }
  
  if (emailInput.value.trim() === '') {
    showError(emailInput, 'emailError', 'Please enter your email');
    isValid = false;
  } else if (!validateEmail(emailInput.value)) {
    showError(emailInput, 'emailError', 'Please enter a valid email');
    isValid = false;
  }
  
  if (subjectInput.value.trim() === '') {
    showError(subjectInput, 'subjectError', 'Please enter a subject');
    isValid = false;
  }
  
  if (messageInput.value.trim() === '') {
    showError(messageInput, 'messageError', 'Please enter your message');
    isValid = false;
  } else if (messageInput.value.trim().length < 10) {
    showError(messageInput, 'messageError', 'Message must be at least 10 characters');
    isValid = false;
  }
  
  if (!isValid) {
    return;
  }
  
  // Show loading state
  const submitBtn = this.querySelector('.submit-btn');
  submitBtn.classList.add('loading');
  submitBtn.disabled = true;
  
  // Simulate form submission (replace with actual EmailJS or backend code)
  setTimeout(() => {
    // Hide loading state
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
    
    // Show success toast
    showToast('Message sent successfully! I\'ll get back to you soon.');
    
    // Reset form
    contactForm.reset();
    charCount.textContent = '0 / 1000';
    
    // Clear any error states
    document.querySelectorAll('.form-group').forEach(group => {
      group.classList.remove('error');
    });
  }, 2000);
});

// Toast notification
function showToast(message) {
  const toastMessage = toast.querySelector('.toast-message');
  toastMessage.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Update footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Skill bar animation on scroll
const skillBars = document.querySelectorAll('.skill-progress');

function animateSkillBars() {
  skillBars.forEach(bar => {
    const barPosition = bar.getBoundingClientRect().top;
    const screenPosition = window.innerHeight;
    
    if (barPosition < screenPosition) {
      bar.style.width = bar.style.width; // This triggers the animation
    }
  });
}

window.addEventListener('scroll', animateSkillBars);
animateSkillBars(); // Run once on load

// Add fade in animation CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);
