document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Back to top
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Contact form -> posts to unified Render backend
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  status.textContent = 'Sending...';

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    // Parse the JSON response from your server
    const result = await res.json();

    if (!res.ok) {
      // If the server explicitly rejected it (like missing fields), show the exact error message
      throw new Error(result.error || 'Server error');
    }
    
    status.textContent = 'Thanks — your message has been sent!';
    form.reset();
  } catch (err) {
    // If the error came from the server validation, display it instead of opening email client
    if (err.message !== 'Failed to fetch' && err.message !== 'Server error') {
      status.textContent = `Error: ${err.message}`;
      return;
    }

    // No backend running/reachable (e.g. opened as a static file or network down) — fall back to mailto.
    const subject = encodeURIComponent(`Portfolio contact from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\nFrom: ${data.name} (${data.email})`);
    window.location.href = `mailto:portiaportia708@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = 'Opening your email app to send this message...';
  }
});