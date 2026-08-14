/* ==========================================================================
   Capparel Corporate Wear — Shared Form Handler
   Handles: #cw-contact-form, #cw-newsletter-form (may appear multiple times
   on one page), #cw-comment-form
   Submits via fetch() to the PHP handlers in /php/, shows inline success /
   error state, and never navigates away from the page.
   ========================================================================== */

(function () {
  'use strict';

  function qsa(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function showFieldError(field, message) {
    field.classList.add('cw-invalid');
    var msg = field.querySelector('.cw-error-msg');
    if (msg) msg.textContent = message;
  }

  function clearFieldError(field) {
    field.classList.remove('cw-invalid');
  }

  function showStatus(statusEl, type, message) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.remove('cw-status--success', 'cw-status--error');
    statusEl.classList.add('cw-status--show', type === 'success' ? 'cw-status--success' : 'cw-status--error');
  }

  function hideStatus(statusEl) {
    if (!statusEl) return;
    statusEl.classList.remove('cw-status--show');
  }

  // Validates every [data-required] .cw-field inside a form.
  // Returns true if the whole form is valid.
  function validateForm(form) {
    var valid = true;
    qsa('.cw-field', form).forEach(function (field) {
      clearFieldError(field);
      var input = field.querySelector('input, select, textarea');
      if (!input) return;

      var required = field.hasAttribute('data-required');
      var value = (input.value || '').trim();

      if (required && !value) {
        showFieldError(field, 'This field is required.');
        valid = false;
        return;
      }
      if (input.type === 'email' && value && !isValidEmail(value)) {
        showFieldError(field, 'Enter a valid email address.');
        valid = false;
      }
    });
    return valid;
  }

  function handleSubmit(form, endpoint) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var statusEl = form.querySelector('.cw-status');
      hideStatus(statusEl);

      // Honeypot: if this hidden field has a value, silently drop the submission
      var honeypot = form.querySelector('.cw-hp input');
      if (honeypot && honeypot.value) {
        return;
      }

      if (!validateForm(form)) {
        showStatus(statusEl, 'error', 'Please fix the highlighted fields and try again.');
        return;
      }

      var submitBtn = form.querySelector('button[type="submit"]');
      var originalLabel = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending…';
      }

      fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'X-Requested-With': 'XMLHttpRequest' }
      })
        .then(function (res) { return res.json().catch(function () { return { success: false }; }); })
        .then(function (data) {
          if (data && data.success) {
            showStatus(statusEl, 'success', data.message || 'Thank you! Your submission has been received.');
            form.reset();
          } else {
            showStatus(statusEl, 'error', (data && data.message) || 'Something went wrong. Please try again.');
          }
        })
        .catch(function () {
          showStatus(statusEl, 'error', 'Network error — please check your connection and try again.');
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalLabel;
          }
        });
    });
  }

  // form.action returns the browser-resolved absolute URL (falls back to the
  // current page if no action="" is set), so this adapts automatically
  // whether the site lives at the domain root or in a subfolder.
  function endpointFor(form, fallback) {
    return form.getAttribute('data-endpoint') || form.action || fallback;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var contact = document.getElementById('cw-contact-form');
    if (contact) handleSubmit(contact, endpointFor(contact, 'php/contact-handler.php'));

    var comment = document.getElementById('cw-comment-form');
    if (comment) handleSubmit(comment, endpointFor(comment, 'php/comment-handler.php'));

    // Newsletter form can appear more than once per page (e.g. footer + banner)
    qsa('.cw-newsletter-form').forEach(function (form) {
      handleSubmit(form, endpointFor(form, 'php/newsletter-handler.php'));
    });
  });
})();
