/* ============================================================
   CLIENT REQUIREMENT FORM
   Full client-side validation, inline error messages and a
   dummy (no-backend) submission that reveals a success panel
   with a short AI-style summary built from the entered data.
   ============================================================ */

(function () {
  const form = document.getElementById('requirementForm');
  if (!form) return;

  const successPanel = document.getElementById('successPanel');
  const summaryBox = document.getElementById('submissionSummary');
  const resetBtn = document.getElementById('resetFormBtn');
  const budgetRange = document.getElementById('budgetRange');
  const budgetValue = document.getElementById('budgetValue');

  const budgetSteps = ['$500 - $1,000', '$1,000 - $2,500', '$2,500 - $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000+'];

  if (budgetRange && budgetValue) {
    const updateBudget = () => (budgetValue.textContent = budgetSteps[budgetRange.value]);
    budgetRange.addEventListener('input', updateBudget);
    updateBudget();
  }

  const validators = {
    fullName: (v) => v.trim().length >= 3 || 'Please enter your full name (min. 3 characters).',
    company: (v) => v.trim().length >= 2 || 'Please enter your company or business name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Please enter a valid email address.',
    phone: (v) => v.trim() === '' || /^[+\d][\d\s-]{6,}$/.test(v.trim()) || 'Please enter a valid phone number.',
    businessType: (v) => v !== '' || 'Please select your business type.',
    problems: (v) => v.trim().length >= 20 || 'Please describe your challenge in at least 20 characters.',
    goal: (v) => v.trim().length >= 15 || 'Please describe your automation goal in at least 15 characters.',
  };

  function fieldWrap(el) {
    return el.closest('.field');
  }
  function showError(el, message) {
    const wrap = fieldWrap(el);
    if (!wrap) return;
    el.classList.add('error');
    const errEl = wrap.querySelector('.error-msg');
    if (errEl) {
      errEl.textContent = message;
      errEl.classList.add('show');
    }
  }
  function clearError(el) {
    const wrap = fieldWrap(el);
    if (!wrap) return;
    el.classList.remove('error');
    const errEl = wrap.querySelector('.error-msg');
    if (errEl) errEl.classList.remove('show');
  }

  function validateField(name) {
    const el = form.elements[name];
    if (!el || !validators[name]) return true;
    const result = validators[name](el.value);
    if (result === true) {
      clearError(el);
      return true;
    }
    showError(el, result);
    return false;
  }

  // live validation on blur / input after first touch
  Object.keys(validators).forEach((name) => {
    const el = form.elements[name];
    if (!el) return;
    el.addEventListener('blur', () => validateField(name));
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(name);
    });
  });

  function validateChannels() {
    const checked = form.querySelectorAll('input[name="channels"]:checked');
    const group = document.getElementById('channelsGroup');
    const errEl = document.getElementById('channelsError');
    if (checked.length === 0) {
      errEl?.classList.add('show');
      group?.classList.add('error-outline');
      return false;
    }
    errEl?.classList.remove('show');
    group?.classList.remove('error-outline');
    return true;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;
    Object.keys(validators).forEach((name) => {
      if (!validateField(name)) valid = false;
    });
    if (!validateChannels()) valid = false;

    if (!valid) {
      const firstError = form.querySelector('.error, .error-outline');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('Please fix the highlighted fields', 'error');
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    const channels = [...form.querySelectorAll('input[name="channels"]:checked')].map((c) => c.value);
    const budgetText = budgetSteps[budgetRange ? budgetRange.value : 0];

    summaryBox.innerHTML = `
      <div class="drawer-row"><span>Full name</span><span>${data.fullName}</span></div>
      <div class="drawer-row"><span>Company</span><span>${data.company}</span></div>
      <div class="drawer-row"><span>Email</span><span>${data.email}</span></div>
      <div class="drawer-row"><span>Phone</span><span>${data.phone.trim() || 'Not provided'}</span></div>
      <div class="drawer-row"><span>Business type</span><span>${data.businessType}</span></div>
      <div class="drawer-row"><span>Channels</span><span>${channels.join(', ')}</span></div>
      <div class="drawer-row"><span>Monthly budget</span><span>${budgetText}</span></div>
      <div class="drawer-row"><span>Challenges</span><span>${data.problems}</span></div>
      <div class="drawer-row"><span>Automation goal</span><span>${data.goal}</span></div>
    `;

    form.hidden = true;
    successPanel.classList.add('show');
    successPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('Requirement submitted successfully (demo — no data leaves this browser)');
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    successPanel.classList.remove('show');
    Object.keys(validators).forEach((name) => form.elements[name] && clearError(form.elements[name]));
    if (budgetRange) {
      budgetRange.value = 0;
      budgetValue.textContent = budgetSteps[0];
    }    document.getElementById('channelsError')?.classList.remove('show');
    document.getElementById('channelsGroup')?.classList.remove('error-outline');    window.scrollTo({ top: form.offsetTop - 100, behavior: 'smooth' });
  });
})();
