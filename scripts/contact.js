// Native HTML5 validation runs before the submit event. No data is transmitted.
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', event => {
    event.preventDefault();
    form.reset();
    status.textContent = 'Thank you! Your form passed validation. No message was sent or stored.';
});
form.addEventListener('reset', () => { status.textContent = ''; });
form.addEventListener('input', () => { status.textContent = ''; });
document.getElementById('submit-button').disabled = false;
