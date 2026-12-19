const links = document.querySelectorAll('.nav__link');

links.forEach((link) => {
  link.addEventListener('click', () => {
    links.forEach((item) => item.classList.remove('nav__link--active'));
    if (!link.classList.contains('nav__link--application')) {
      link.classList.add('nav__link--active');
    }
  });
});

const modal = document.querySelector('#application-modal');
const applicationLinks = document.querySelectorAll(
  'a[href="https://discord.gg/Eg6uWQgQYx"]'
);

function openApplicationModal(event) {
  event.preventDefault();
  modal.hidden = false;
  modal.querySelector('.application-modal__panel').classList.remove('application-modal__panel--open');
  modal.querySelector('.application-envelope').classList.remove('application-envelope--opening');
  modal.querySelector('.application-envelope').focus();
  document.body.style.overflow = 'hidden';
}

function closeApplicationModal() {
  modal.hidden = true;
  modal.querySelector('.application-modal__panel').classList.remove('application-modal__panel--open');
  modal.querySelector('.application-envelope').classList.remove('application-envelope--opening');
  document.body.style.overflow = '';
}

modal.querySelector('.application-envelope').addEventListener('click', () => {
  const panel = modal.querySelector('.application-modal__panel');
  const envelope = modal.querySelector('.application-envelope');
  envelope.classList.add('application-envelope--opening');
  window.setTimeout(() => {
    panel.classList.add('application-modal__panel--open');
    modal.querySelector('.application-modal__cancel').focus();
  }, 1050);
});

applicationLinks.forEach((link) => {
  if (!link.classList.contains('application-modal__confirm')) {
    link.addEventListener('click', openApplicationModal);
  }
});

document.querySelectorAll('[data-close-modal]').forEach((control) => {
  control.addEventListener('click', closeApplicationModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) {
    closeApplicationModal();
  }
});
