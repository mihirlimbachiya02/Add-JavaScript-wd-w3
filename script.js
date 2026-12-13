/* ---------- Feature 1: dark / light mode ---------- */
const root = document.documentElement;
const themeButton = document.getElementById('theme-toggle');

function setTheme(theme) {
  root.dataset.theme = theme;                       // CSS reads this attribute
  themeButton.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  themeButton.setAttribute('aria-pressed', theme === 'dark');
  try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked: ignore */ }
}

let savedTheme = null;
try { savedTheme = localStorage.getItem('theme'); } catch (e) { /* ignore */ }
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
setTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

themeButton.addEventListener('click', function () {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});

/* ---------- Feature 2: contact form email check ---------- */
const form = document.getElementById('contact-form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');
const formStatus = document.getElementById('form-status');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // text@text.text

function checkEmail() {
  const value = emailInput.value.trim();
  let message = '';
  if (value === '') {
    message = 'Please enter your email address.';
  } else if (!emailPattern.test(value)) {
    message = 'Please enter a valid email, like name@example.com.';
  }
  emailError.textContent = message;
  emailInput.classList.toggle('invalid', message !== '');
  emailInput.setAttribute('aria-invalid', message !== '');
  return message === '';
}

form.addEventListener('submit', function (event) {
  event.preventDefault();                           // stop the page reloading
  formStatus.textContent = '';
  if (!checkEmail()) { emailInput.focus(); return; }
  if (!form.checkValidity()) { form.reportValidity(); return; }
  formStatus.textContent = 'Thank you! Your details look good. (Demo form: nothing is sent yet.)';
  form.reset();
});
emailInput.addEventListener('input', function () {
  if (emailError.textContent !== '') checkEmail();  // clear the error as soon as it is fixed
});

/* ---------- Feature 3: back to top button ---------- */
const topButton = document.getElementById('back-to-top');

window.addEventListener('scroll', function () {
  topButton.classList.toggle('show', window.scrollY > 300);
});
topButton.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
