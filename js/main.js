// ==============================================
// Gojo Technology PLC — site scripts
// ==============================================

// 1) Put your real email here. The contact form opens the visitor's
//    email app with their message, addressed to this email.
const COMPANY_EMAIL = 'info@gojotechnology.com';

// Show the email on the page
const emailLink = document.getElementById('contact-email');
if (emailLink && !COMPANY_EMAIL.includes('example.com')) {
  emailLink.textContent = COMPANY_EMAIL;
  emailLink.href = 'mailto:' + COMPANY_EMAIL;
}

// 2) Footer year updates automatically
document.getElementById('year').textContent = new Date().getFullYear();

// 3) Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// 4) Contact form: opens an email draft with the visitor's message
document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const am = document.documentElement.lang === 'am';
  const subject = (am ? 'ከድረ-ገጹ የመጣ ጥያቄ፦ ' : 'Website inquiry from ') + f.name.value;
  const body = `Name: ${f.name.value}\nContact: ${f.reply.value}\n\n${f.message.value}`;
  window.location.href =
    `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById('form-note').textContent = am
    ? 'የኢሜይል መተግበሪያዎ መልዕክትዎን ይዞ ይከፈታል። እንዲሁም በ+251 913 306 128 ሊደውሉልን ይችላሉ።'
    : 'Your email app should open with your message. You can also call us at +251 913 306 128.';
});
