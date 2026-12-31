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

// 4) Contact form: opens WhatsApp (app or web) with the visitor's message
//    to the company number; many visitors have no email app set up
const WHATSAPP_NUMBER = '251913306128';
document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const text = `Hello Gojo Technology,\n\n${f.message.value}\n\nName: ${f.name.value}\nContact: ${f.reply.value}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  document.getElementById('form-note').innerHTML =
    'WhatsApp should open with your message: press send there. No WhatsApp? Email <a href="mailto:' +
    COMPANY_EMAIL + '">' + COMPANY_EMAIL + '</a> or call +251 913 306 128.';
});
