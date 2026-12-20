// The keys match the three choices in the class finder.
const classes = {
  chair: { name: 'Gentle Yoga', time: 'Monday at 10 am', minutes: 45 },
  evening: { name: 'Vinyasa', time: 'Wednesday at 6 pm', minutes: 60 },
  relax: { name: 'Restorative Yoga', time: 'Saturday at 9 am', minutes: 50 }
};

const goal = document.getElementById('goal');
const result = document.getElementById('result');
const form = document.querySelector('form');
const interest = document.getElementById('interest');
const contact = document.getElementById('contact');
const phone = document.getElementById('phone');
const statusLine = document.getElementById('status');
const key = 'riverbend.goal';

function showClass(restored) {
  const choice = classes[goal.value];
  statusLine.textContent = '';
  if (!choice) {
    interest.value = '';
    result.textContent = '';
    return;
  }

  interest.value = choice.name;
  setError(interest, '');
  let start = 'Try ';
  if (restored) {
    start = 'Welcome back. Your saved choice matches ';
  }
  result.textContent = start + choice.name + ' on ' + choice.time +
    ' (' + choice.minutes + ' minutes). We selected it on the form below.';
}

// Only save the class preference. The form stays on this page.
function savePreference() {
  showClass(false);
  try {
    if (goal.value) {
      localStorage.setItem(key, goal.value);
    } else {
      localStorage.removeItem(key);
    }
  } catch {
    result.textContent += ' This browser cannot save your preference.';
  }
}

function loadPreference() {
  try {
    const saved = localStorage.getItem(key);
    if (saved) {
      goal.value = saved;
      if (goal.value) showClass(true);
    }
  } catch {
    result.textContent = 'Preferences are available for this visit only.';
  }
}

// Each field has a matching error message in the HTML.
function setError(field, message) {
  const error = document.getElementById(field.id + '-error');
  error.textContent = message;
  if (message) {
    field.setAttribute('aria-invalid', 'true');
  } else {
    field.removeAttribute('aria-invalid');
  }
}

function updatePhoneRequirement() {
  phone.required = contact.value === 'Phone';
  setError(phone, '');
  statusLine.textContent = '';
}

function checkForm(event) {
  event.preventDefault();
  const student = document.getElementById('name');
  const email = document.getElementById('email');

  if (!student.value.trim()) {
    setError(student, 'Enter your name.');
  }
  if (!email.validity.valid) {
    setError(email, 'Enter an email like name@example.com.');
  }
  // Ignore common phone formatting before counting the digits.
  const digits = phone.value.replace(/[ ()+.-]/g, '');
  if (phone.required && !/^\d{7,15}$/.test(digits)) {
    setError(phone, 'Enter a phone number for the callback.');
  }
  if (!interest.value) {
    setError(interest, 'Choose a class or workshop.');
  }

  const firstError = form.querySelector('[aria-invalid="true"]');
  if (firstError) {
    statusLine.textContent = 'Check the highlighted fields.';
    firstError.focus();
  } else {
    statusLine.textContent = 'Your entries for ' + interest.value + ' look good. Nothing was sent.';
  }
}

function clearFeedback(event) {
  const field = event.target;
  if (field.hasAttribute('aria-invalid')) {
    setError(field, '');
  }
  statusLine.textContent = '';
}

goal.addEventListener('change', savePreference);
contact.addEventListener('change', updatePhoneRequirement);
form.addEventListener('input', clearFeedback);
form.addEventListener('submit', checkForm);
form.noValidate = true;
updatePhoneRequirement();
loadPreference();
