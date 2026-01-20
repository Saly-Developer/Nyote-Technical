// NYOTE TECHNICAL — Simple Interactivity
// - Page load toast message
// - Navigation hover effect (subtle)
// - Basic contact form validation

document.addEventListener('DOMContentLoaded', () => {
  // Dynamic year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Page load toast
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = 'Welcome to NYOTE TECHNICAL — building reliable, scalable solutions.';
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
    }, 3500);
  }

  // Enhance nav hover with JS (adds a class briefly)
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => link.classList.add('hovering'));
    link.addEventListener('mouseleave', () => link.classList.remove('hovering'));
  });

  // Contact form validation
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');

      const nameError = document.getElementById('nameError');
      const emailError = document.getElementById('emailError');
      const messageError = document.getElementById('messageError');

      let valid = true;

      // Name validation
      if (!name.value.trim() || name.value.trim().length < 2) {
        nameError.textContent = 'Please enter your name (at least 2 characters).';
        valid = false;
      } else {
        nameError.textContent = '';
      }

      // Email validation (basic pattern)
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailPattern.test(email.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
        valid = false;
      } else {
        emailError.textContent = '';
      }

      // Message validation
      if (!message.value.trim() || message.value.trim().length < 10) {
        messageError.textContent = 'Please provide a message (at least 10 characters).';
        valid = false;
      } else {
        messageError.textContent = '';
      }

      if (valid) {
        // Simulate success
        alert('Thank you! Your message has been received. We will get back to you shortly.');
        form.reset();
      }
    });
  }
});
