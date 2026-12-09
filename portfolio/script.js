const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 640px)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.hidden = mobile.matches && !open;
}

function syncMenu() {
  menuButton.hidden = !mobile.matches;
  setMenu(false);
}

syncMenu();
mobile.addEventListener('change', syncMenu);
menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link && mobile.matches) {
    setMenu(false);
    const section = document.querySelector(link.hash);
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  }
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

const filters = document.querySelector('.filters');
const projectCards = Array.from(document.querySelectorAll('.project-card'));
const filterStatus = document.querySelector('#filter-status');
filters.hidden = false;

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  let shown = 0;
  for (const card of projectCards) {
    card.hidden = selected.dataset.filter !== 'all' && card.dataset.category !== selected.dataset.filter;
    if (!card.hidden) shown += 1;
  }
  filterStatus.textContent = shown === 1 ? 'Showing 1 project.' : `Showing ${shown} projects.`;
});

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const fields = [
  { input: form.elements.name, requiredMessage: 'Enter your name.' },
  { input: form.elements.email, requiredMessage: 'Enter your email address.' },
  { input: form.elements.message, requiredMessage: 'Enter a message.' }
];

function validateField({ input, requiredMessage }) {
  const error = document.getElementById(`${input.id}-error`);
  let message = '';

  if (!input.value.trim()) {
    message = requiredMessage;
  } else if (input.validity.typeMismatch) {
    message = 'Enter an email address in the format name@example.com.';
  }

  error.textContent = message;
  error.hidden = !message;
  if (message) {
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.removeAttribute('aria-invalid');
  }
  return !message;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  // Validate every field, then move focus to the first error.
  const invalidFields = fields.filter((field) => !validateField(field));
  if (invalidFields.length) {
    formStatus.textContent = 'Review the highlighted fields.';
    invalidFields[0].input.focus();
    return;
  }

  formStatus.textContent = 'Validation passed. No message was sent.';
});

form.addEventListener('input', (event) => {
  formStatus.textContent = '';
  const field = fields.find(({ input }) => input === event.target);
  if (field?.input.hasAttribute('aria-invalid')) validateField(field);
});

form.noValidate = true;
document.querySelector('#validate-button').disabled = false;

const backToTop = document.querySelector('#back-to-top');
backToTop.addEventListener('click', () => {
  // Keep native anchor scrolling and return keyboard focus to the header.
  document.querySelector('#top').focus({ preventScroll: true });
});
