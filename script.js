/*
  script.js — behavior for the animated login demo

  Responsibilities:
  - Handle small, client-side validation feedback (no backend auth).
  - Manage UI states (loading spinner, success overlay, error messages).
  - Keep accessibility hints up-to-date (aria-pressed, aria-live messages).

  Notes for contributors:
  - Keep visual changes in `styles.css`. Only update DOM state here.
  - To integrate a backend, replace the simulated `setTimeout` with a
    `fetch()` call and handle real responses and error cases.
*/

// Cached DOM nodes used by the script
/**
 * DOM references
 * - `form` — the HTMLFormElement for the login form. Used to read values
 *   and reset the form programmatically.
 * - `submitBtn` — primary submit button; toggled disabled and `loading` class
 *   to reflect pending network activity.
 * - `success` — overlay element shown after successful submission.
 * - `toggle` — button that toggles password visibility; aria-pressed
 *   reflects the current state.
 * - `pwd` — password input element; its `type` is changed between
 *   `password` and `text` for the visibility toggle.
 */
const form = document.getElementById('loginForm');
const submitBtn = document.getElementById('submitBtn');
const success = document.getElementById('success');
const toggle = document.getElementById('togglePwd');
const pwd = document.getElementById('password');

// Toggle password visibility — purely presentational behavior.
// Keeps an accessible `aria-pressed` state on the toggle button.
/**
 * Toggle password visibility
 * - Side effects: changes `pwd.type`, updates `toggle.textContent`, and
 *   sets `aria-pressed` to 'true' or 'false'. This function does not
 *   return a value. It is safe to call idempotently.
 */
toggle.addEventListener('click', () => {
  if (pwd.type === 'password') {
    // Show password characters
    pwd.type = 'text';
    toggle.textContent = 'Hide';
    toggle.setAttribute('aria-pressed', 'true');
  } else {
    // Mask password characters
    pwd.type = 'password';
    toggle.textContent = 'Show';
    toggle.setAttribute('aria-pressed', 'false');
  }
});

// Helper to set field-specific error messages. Keep text-only content here
// and let CSS do the styling for the `.error` element.
/**
 * setFieldError(field, message)
 * - Parameters:
 *   - field: the input DOM node (e.g., `form.email` or `form.password`).
 *   - message: string message to display. Pass empty string to clear.
 * - Side effects: writes text into the sibling `.error` element inside the
 *   field wrapper. The `.error` element has `aria-live="polite"`, so
 *   assistive tech will announce changes.
 * - Returns: undefined.
 */
function setFieldError(field, message) {
  const err = field.parentElement.querySelector('.error');
  if (err) err.textContent = message || '';
}

// Form submit handler: simple client-side validation and simulated network
// latency. Replace the timeout below when integrating a real API.
/**
 * Form submit handler
 * - Validates the form fields and shows inline errors via `setFieldError`.
 * - On successful validation, toggles the loading UI and simulates a
 *   network request. Replace the `setTimeout` with a real `fetch()` to
 *   integrate with a backend.
 * - Parameters: receives the submit event object (from the browser).
 * - Side effects: manipulates the DOM (adds/removes `.loading`, disables
 *   the submit button, shows `success` overlay, resets form).
 * - Returns: prevents default submission; function returns undefined.
 */
form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Basic validation: trim email and check pattern, check password length.
  const email = form.email.value.trim();
  const password = form.password.value;
  let ok = true;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFieldError(form.email, 'Enter a valid email');
    ok = false;
  } else setFieldError(form.email, '');

  if (!password || password.length < 6) {
    setFieldError(form.password, 'Password must be 6+ characters');
    ok = false;
  } else setFieldError(form.password, '');

  if (!ok) return; // prevent submit until validation passes

  // Simulate an async request: show loading state then reveal success UI.
  submitBtn.classList.add('loading');
  submitBtn.setAttribute('disabled', '');

  setTimeout(() => {
    submitBtn.classList.remove('loading');
    submitBtn.removeAttribute('disabled');

    // Show the success overlay. In a real app, check response.success
    // and show field-specific server errors if needed.
    success.hidden = false;

    // Clear form state to prepare for the next potential login attempt.
    form.reset();
  }, 1100);
});

// Remove visible error as the user types to give immediate feedback.
[...document.querySelectorAll('.field input')].forEach(input => {
  input.addEventListener('input', () => setFieldError(input, ''));
});

/*
  Developer tips:
  - To wire this up to a backend, replace the `setTimeout` with an
    async `fetch('/login', { method: 'POST', body: formData })` and
    update the UI based on the JSON response.
  - Keep validation consistent: perform server-side validation too.
*/
