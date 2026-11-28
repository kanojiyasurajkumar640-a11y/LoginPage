// CYVEX demo login interactions. No credentials are sent or stored.
(() => {
  const canvas = document.getElementById('rain');
  const ctx = canvas.getContext('2d');
  let columns = [], width = 0, height = 0, frame;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    columns = Array.from({length: Math.ceil(width / 18)}, () => Math.random() * height);
  }
  function draw() {
    ctx.fillStyle = 'rgba(5,10,20,.12)';
    ctx.fillRect(0, 0, width, height);
    ctx.font = '12px monospace';
    columns.forEach((y, i) => {
      ctx.fillStyle = i % 5 === 0 ? '#27e8ff' : '#17647b';
      ctx.fillText(Math.random() > .5 ? '1' : '0', i * 18, y);
      columns[i] = y > height && Math.random() > .975 ? 0 : y + 13;
    });
    frame = requestAnimationFrame(draw);
  }
  resize(); draw();
  window.addEventListener('resize', resize);

  const form = document.getElementById('login-form');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const toggle = document.getElementById('toggle-password');
  const strength = document.getElementById('strength-bar');
  const toast = document.getElementById('toast');
  const submit = document.getElementById('submit-btn');

  function showError(fieldId, message) {
    const field = document.getElementById(fieldId + '-field');
    document.getElementById(fieldId + '-error').textContent = message;
    field.classList.toggle('invalid', Boolean(message));
    return !message;
  }
  function validEmail() {
    const value = email.value.trim();
    return showError('email', !value ? 'Please enter your email address.' :
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? 'Enter a valid email address.' : '');
  }
  function validPassword() {
    const value = password.value;
    return showError('password', !value ? 'Please enter your password.' :
      value.length < 8 ? 'Use at least 8 characters for this demo.' : '');
  }
  function showToast(message, fail = false) {
    toast.textContent = message;
    toast.classList.toggle('fail', fail);
    toast.classList.add('show');
  }

  toggle.addEventListener('click', () => {
    const reveal = password.type === 'password';
    password.type = reveal ? 'text' : 'password';
    toggle.textContent = reveal ? 'HIDE' : 'SHOW';
    toggle.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
  });

  password.addEventListener('input', () => {
    const value = password.value;
    let score = 0;
    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    strength.style.width = (score * 25) + '%';
    strength.style.background = ['#ff5874','#ff5874','#ffb84a','#27e8ff','#54ffb4'][score];
  });
  email.addEventListener('blur', validEmail);
  password.addEventListener('blur', validPassword);

  form.addEventListener('submit', event => {
    event.preventDefault();
    toast.classList.remove('show');
    const valid = validEmail() & validPassword();
    if (!valid) {
      showToast('Please check the highlighted fields.', true);
      return;
    }
    submit.disabled = true;
    submit.querySelector('span').textContent = 'CHECKING DEMO...';
    setTimeout(() => {
      submit.disabled = false;
      submit.querySelector('span').textContent = 'AUTHENTICATE';
      showToast('Demo successful — no account was created and no data was sent.');
    }, 700);
  });

  document.getElementById('forgot-link').addEventListener('click', event => {
    event.preventDefault();
    showToast('Password recovery is not available in this demo.', true);
  });
  document.getElementById('request-link').addEventListener('click', event => {
    event.preventDefault();
    showToast('Access requests are not connected in this demo.', true);
  });
})();
