// Menu responsivo para dispositivos menores.
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.getElementById('site-nav');
const navLinks = document.querySelectorAll('.site-nav a');

menuToggle?.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Alternância de tema claro/escuro.
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
  document.body.setAttribute('data-theme', 'dark');
  themeToggle.textContent = '☀️';
}

themeToggle?.addEventListener('click', () => {
  const isDark = document.body.getAttribute('data-theme') === 'dark';

  if (isDark) {
    document.body.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
    themeToggle.textContent = '🌙';
  } else {
    document.body.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
    themeToggle.textContent = '☀️';
  }
});

// Validação e simulação de envio do formulário.
const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

form?.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    formMessage.textContent = 'Preencha todos os campos antes de enviar.';
    formMessage.className = 'form-message error';
    return;
  }

  if (!emailRegex.test(email)) {
    formMessage.textContent = 'Informe um e-mail válido, como exemplo@dominio.com.';
    formMessage.className = 'form-message error';
    return;
  }

  // Simulação do envio com mensagem de confirmação.
  form.reset();
  formMessage.textContent = 'Mensagem enviada com sucesso!';
  formMessage.className = 'form-message success';
  window.alert('Mensagem enviada com sucesso!');
});
