const classes = [
  { goal: 'chair', name: 'Gentle Yoga', time: 'Monday at 10 am', minutes: 45 },
  { goal: 'evening', name: 'Vinyasa', time: 'Wednesday at 6 pm', minutes: 60 },
  { goal: 'relax', name: 'Restorative Yoga', time: 'Saturday at 9 am', minutes: 50 }
];
const goal = document.querySelector('#goal');
const result = document.querySelector('#result');
const interest = document.querySelector('#interest');
const form = document.querySelector('form');
const statusLine = document.querySelector('#status');
const key = 'riverbend.goal';

function showClass(restored) {
  const choice = classes.find(item => item.goal === goal.value);
  statusLine.textContent = '';
  if (!choice) {
    result.textContent = '';
    interest.value = '';
    return;
  }
  interest.value = choice.name;
  clearError(interest);
  const prefix = restored ? 'Welcome back. Your saved choice matches ' : 'Try ';
  result.textContent = prefix + choice.name + ' on ' + choice.time +
    ' (' + choice.minutes + ' minutes). We selected it on the form below.';
}
goal.addEventListener('change', () => {
  showClass(false);
  try {
    if (goal.value) localStorage.setItem(key, goal.value);
    else localStorage.removeItem(key);
  } catch {
    result.textContent += ' This browser cannot save your preference.';
  }
});
try {
  const saved = localStorage.getItem(key);
  if (classes.some(item => item.goal === saved)) {
    goal.value = saved;
    showClass(true);
  }
} catch {
  result.textContent = 'Preferences are available for this visit only.';
}

function clearError(field) {
  document.getElementById(field.id + '-error')?.remove();
  field.removeAttribute('aria-invalid');
  field.removeAttribute('aria-describedby');
}
function checkForm(event) {
  event.preventDefault();
  let firstError = null;
  function report(id, message) {
    const field = document.getElementById(id);
    const error = document.createElement('span');
    error.id = id + '-error';
    error.className = 'error';
    error.textContent = message;
    field.after(error);
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', error.id);
    if (!firstError) firstError = field;
  }
  const fields = form.elements;
  form.querySelectorAll('[aria-invalid]').forEach(clearError);
  if (!fields.namedItem('name').value.trim()) report('name', 'Enter your name.');
  if (!fields.email.validity.valid) report('email', 'Enter an email like name@example.com.');
  if (fields.contact.value === 'Phone' && !/^\d{7,15}$/.test(fields.phone.value.replace(/[ ()+.-]/g, ''))) {
    report('phone', 'Enter a phone number for the callback.');
  }
  if (!interest.value) report('interest', 'Choose a class or workshop.');
  if (firstError) {
    statusLine.textContent = 'Check the highlighted fields.';
    firstError.focus();
  } else {
    statusLine.textContent = 'Your entries for ' + interest.value + ' look good. Nothing was sent.';
  }
}
function updatePhoneRequirement() {
  const phone = form.elements.phone;
  phone.required = form.elements.contact.value === 'Phone';
  if (!phone.required) clearError(phone);
  statusLine.textContent = '';
}
form.elements.contact.addEventListener('change', updatePhoneRequirement);
updatePhoneRequirement();
form.noValidate = true;
form.addEventListener('submit', checkForm);
form.addEventListener('input', event => {
  clearError(event.target);
  if (event.target.id === 'contact') clearError(form.elements.phone);
  statusLine.textContent = '';
});
