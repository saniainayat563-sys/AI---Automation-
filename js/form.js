/* ============================================================
   CLIENT REQUIREMENT FORM
   Full client-side validation, inline error messages and a
   frontend-only submission flow that writes to localStorage,
   surfaces a success panel and updates the CRM/dashboard state.
   ============================================================ */

(function () {
  const form = document.getElementById('requirementForm');
  if (!form) return;

  const successPanel = document.getElementById('successPanel');
  const summaryBox = document.getElementById('submissionSummary');
  const resetBtn = document.getElementById('resetFormBtn');
  const budgetRange = document.getElementById('budgetRange');
  const budgetValue = document.getElementById('budgetValue');
  const viewCrmLink = document.getElementById('viewCrmLink');

  const budgetSteps = ['$500 - $1,000', '$1,000 - $2,500', '$2,500 - $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000+'];

  if (budgetRange && budgetValue) {
    const updateBudget = () => {
      budgetValue.textContent = budgetSteps[budgetRange.value];
    };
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
    el.setAttribute('aria-invalid', 'true');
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
    el.setAttribute('aria-invalid', 'false');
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

  function resetDisplay() {
    form.hidden = false;
    successPanel?.classList.remove('show');
    Object.keys(validators).forEach((name) => form.elements[name] && clearError(form.elements[name]));
    if (budgetRange) {
      budgetRange.value = 0;
      budgetValue.textContent = budgetSteps[0];
    }
    document.getElementById('channelsError')?.classList.remove('show');
    document.getElementById('channelsGroup')?.classList.remove('error-outline');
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
    const budgetIndex = Number(budgetRange?.value || 0);
    const priority = budgetIndex >= 4 || data.businessType === 'Finance' ? 'High' : budgetIndex >= 2 ? 'Medium' : 'Low';
    const source = channels.includes('WhatsApp') ? 'WhatsApp' : channels.includes('Email') ? 'Website' : 'Referral';
    const lead = {
      id: `LD-${Date.now().toString().slice(-4)}`,
      name: data.fullName,
      company: data.company,
      email: data.email,
      phone: data.phone || '',
      businessType: data.businessType,
      source,
      status: 'New',
      priority,
      assignedTo: 'Sarah Jenkins',
      budget: budgetText,
      createdDate: new Date().toISOString().slice(0, 10),
      lastActivity: 'Just now',
      probability: Math.min(95, 35 + budgetIndex * 10 + (channels.length > 2 ? 10 : 0)),
      summary: `Requested ${channels.join(', ')} automation to improve ${data.problems.slice(0, 110)}. Target outcome: ${data.goal.slice(0, 120)}.`,
    };

    const existingLeads = window.tijaratStore?.getStoredLeads() || [];
    window.tijaratStore?.saveLeads([lead, ...existingLeads]);

    summaryBox.innerHTML = `
      <div class="drawer-row"><span>Full name</span><span>${lead.name}</span></div>
      <div class="drawer-row"><span>Company</span><span>${lead.company}</span></div>
      <div class="drawer-row"><span>Email</span><span>${lead.email}</span></div>
      <div class="drawer-row"><span>Phone</span><span>${lead.phone || 'Not provided'}</span></div>
      <div class="drawer-row"><span>Business type</span><span>${lead.businessType}</span></div>
      <div class="drawer-row"><span>Channels</span><span>${channels.join(', ')}</span></div>
      <div class="drawer-row"><span>Monthly budget</span><span>${lead.budget}</span></div>
      <div class="drawer-row"><span>Automation goal</span><span>${data.goal}</span></div>
    `;

    form.hidden = true;
    successPanel?.classList.add('show');
    viewCrmLink?.classList.remove('is-hidden');
    successPanel?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('Requirement submitted successfully and added to the CRM');
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    resetDisplay();
    viewCrmLink?.classList.add('is-hidden');
    window.scrollTo({ top: form.offsetTop - 100, behavior: 'smooth' });
  });

  viewCrmLink?.classList.add('is-hidden');
  resetDisplay();
})();
