/* ============================================================
   CRM / LEADS MANAGEMENT PAGE LOGIC
   Loads sample leads, merges any new submissions from localStorage,
   provides search, status/priority filtering, sorting, pagination,
   a detail drawer and a real CSV export for the current filtered set.
   ============================================================ */

(async function () {
  const ROWS_PER_PAGE = 6;
  let baseLeads = (await loadData('data/sample_leads.json', '__LEADS_FALLBACK')) || [];
  let allLeads = window.tijaratStore?.mergeLeads(baseLeads) || [...baseLeads];
  let filtered = [...allLeads];
  let currentPage = 1;
  let sortKey = 'createdDate';
  let sortDirection = 'desc';

  const tbody = document.getElementById('leadsBody');
  const searchInput = document.getElementById('leadSearch');
  const statusFilter = document.getElementById('statusFilter');
  const priorityFilter = document.getElementById('priorityFilter');
  const clearBtn = document.getElementById('clearFilters');
  const paginationEl = document.getElementById('pagination');
  const resultCount = document.getElementById('resultCount');
  const exportBtn = document.getElementById('exportCsv');

  const drawer = document.getElementById('leadDrawer');
  const drawerBody = document.getElementById('drawerBody');
  const drawerClose = document.getElementById('drawerClose');
  const scrim = document.getElementById('drawerScrim');

  function refreshLeads() {
    allLeads = window.tijaratStore?.mergeLeads(baseLeads) || [...baseLeads];
    populateFilterOptions();
    applyFilters();
  }

  refreshLeads();

  searchInput?.addEventListener('input', () => {
    currentPage = 1;
    applyFilters();
  });
  statusFilter?.addEventListener('change', () => {
    currentPage = 1;
    applyFilters();
  });
  priorityFilter?.addEventListener('change', () => {
    currentPage = 1;
    applyFilters();
  });
  clearBtn?.addEventListener('click', () => {
    searchInput.value = '';
    statusFilter.value = '';
    priorityFilter.value = '';
    currentPage = 1;
    applyFilters();
  });
  exportBtn?.addEventListener('click', exportCsv);
  drawerClose?.addEventListener('click', closeDrawer);
  scrim?.addEventListener('click', closeDrawer);
  window.addEventListener('tijarat:leads-updated', refreshLeads);

  document.querySelectorAll('[data-sort]').forEach((header) => {
    header.addEventListener('click', () => {
      const nextKey = header.dataset.sort;
      if (sortKey === nextKey) {
        sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        sortKey = nextKey;
        sortDirection = 'asc';
      }
      applyFilters();
    });
  });

  function populateFilterOptions() {
    if (!statusFilter || !priorityFilter) return;
    statusFilter.innerHTML = '<option value="">All Statuses</option>';
    priorityFilter.innerHTML = '<option value="">All Priorities</option>';
    const statuses = [...new Set(allLeads.map((l) => l.status))];
    const priorities = [...new Set(allLeads.map((l) => l.priority))];
    statuses.forEach((s) => statusFilter.insertAdjacentHTML('beforeend', `<option value="${s}">${s}</option>`));
    priorities.forEach((p) => priorityFilter.insertAdjacentHTML('beforeend', `<option value="${p}">${p}</option>`));
  }

  function applyFilters() {
    const q = (searchInput?.value || '').toLowerCase().trim();
    const status = statusFilter?.value || '';
    const priority = priorityFilter?.value || '';

    filtered = allLeads.filter((l) => {
      const matchesQ =
        !q || l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q) || l.email.toLowerCase().includes(q);
      const matchesStatus = !status || l.status === status;
      const matchesPriority = !priority || l.priority === priority;
      return matchesQ && matchesStatus && matchesPriority;
    });

    filtered = [...filtered].sort((a, b) => {
      const aValue = sortKey === 'createdDate' ? new Date(a[sortKey]).getTime() : String(a[sortKey] || '').toLowerCase();
      const bValue = sortKey === 'createdDate' ? new Date(b[sortKey]).getTime() : String(b[sortKey] || '').toLowerCase();
      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    render();
  }

  function statusBadgeClass(status) {
    return (
      {
        New: 'badge-new',
        Contacted: 'badge-new',
        Qualified: 'badge-qualified',
        'Proposal Sent': 'badge-proposal',
        Won: 'badge-won',
        Lost: 'badge-lost',
      }[status] || 'badge-new'
    );
  }
  function priorityBadgeClass(priority) {
    return { High: 'badge-high', Medium: 'badge-medium', Low: 'badge-low' }[priority] || 'badge-low';
  }
  function initials(name) {
    return name
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }
  function sourceIcon(source) {
    return { WhatsApp: '💬', Website: '🌐', Referral: '🤝' }[source] || '📥';
  }

  function render() {
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / ROWS_PER_PAGE));
    currentPage = Math.min(currentPage, totalPages);
    const start = (currentPage - 1) * ROWS_PER_PAGE;
    const pageItems = filtered.slice(start, start + ROWS_PER_PAGE);

    if (resultCount) {
      resultCount.textContent =
        total === 0
          ? 'No leads match your filters'
          : `Showing ${start + 1} to ${Math.min(start + ROWS_PER_PAGE, total)} of ${total} leads`;
    }

    if (!tbody) return;

    if (pageItems.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7"><div class="empty-state">No leads found. Try adjusting your search or filters.</div></td></tr>';
    } else {
      tbody.innerHTML = pageItems
        .map(
          (l) => `
        <tr>
          <td>
            <div class="assignee">
              <span class="avatar">${initials(l.name)}</span>
              <div>
                <div class="cell-name">${l.name}</div>
                <div class="cell-sub">${l.email}</div>
              </div>
            </div>
          </td>
          <td>${l.company}</td>
          <td>${sourceIcon(l.source)} ${l.source}</td>
          <td><span class="badge ${statusBadgeClass(l.status)}">${l.status}</span></td>
          <td><span class="badge ${priorityBadgeClass(l.priority)}">${l.priority}</span></td>
          <td>${l.assignedTo}</td>
          <td>
            <div class="row-actions">
              <button class="btn btn-ghost btn-sm" data-view="${l.id}">View</button>
              <button class="icon-btn" title="More" onclick="showToast('More actions coming soon (demo)','info')">⋮</button>
            </div>
          </td>
        </tr>`
        )
        .join('');

      tbody.querySelectorAll('[data-view]').forEach((btn) => btn.addEventListener('click', () => openDrawer(btn.dataset.view)));
    }

    renderPagination(totalPages, total);
  }

  function renderPagination(totalPages, total) {
    if (!paginationEl) return;
    if (total === 0) {
      paginationEl.innerHTML = '';
      return;
    }
    let btns = `<button ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}">‹</button>`;
    for (let p = 1; p <= totalPages; p++) {
      if (p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1) {
        btns += `<button class="${p === currentPage ? 'active' : ''}" data-page="${p}">${p}</button>`;
      } else if (p === currentPage - 2 || p === currentPage + 2) {
        btns += '<span>…</span>';
      }
    }
    btns += `<button ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">›</button>`;
    paginationEl.innerHTML = btns;
    paginationEl.querySelectorAll('button[data-page]').forEach((b) =>
      b.addEventListener('click', () => {
        currentPage = Number(b.dataset.page);
        render();
      })
    );
  }

  function openDrawer(id) {
    const lead = allLeads.find((l) => l.id === id);
    if (!lead || !drawer) return;
    drawerBody.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
        <span class="avatar" style="width:48px;height:48px;font-size:1rem;">${initials(lead.name)}</span>
        <div>
          <div style="color:var(--text-hi);font-weight:700;font-size:1.05rem;">${lead.name}</div>
          <div style="color:var(--text-low);font-size:.8rem;">${lead.company}</div>
        </div>
      </div>
      <div class="drawer-row"><span>Email</span><span>${lead.email}</span></div>
      <div class="drawer-row"><span>Business type</span><span>${lead.businessType}</span></div>
      <div class="drawer-row"><span>Source</span><span>${sourceIcon(lead.source)} ${lead.source}</span></div>
      <div class="drawer-row"><span>Status</span><span><span class="badge ${statusBadgeClass(lead.status)}">${lead.status}</span></span></div>
      <div class="drawer-row"><span>Priority</span><span><span class="badge ${priorityBadgeClass(lead.priority)}">${lead.priority}</span></span></div>
      <div class="drawer-row"><span>Budget</span><span>${lead.budget}</span></div>
      <div class="drawer-row"><span>Assigned to</span><span>${lead.assignedTo}</span></div>
      <div class="drawer-row"><span>Created</span><span>${lead.createdDate}</span></div>
      <div class="drawer-row"><span>Last activity</span><span>${lead.lastActivity}</span></div>
      <div class="drawer-note"><strong style="color:var(--text-hi);">Requirement summary</strong><p style="margin-top:6px;">${lead.summary}</p></div>
      <div style="display:flex;gap:10px;margin-top:20px;">
        <a href="proposal.html?lead=${lead.id}" class="btn btn-primary btn-block">Generate Proposal</a>
      </div>
    `;
    drawer.classList.add('open');
    scrim.classList.add('show');
  }
  function closeDrawer() {
    drawer?.classList.remove('open');
    scrim?.classList.remove('show');
  }

  function exportCsv() {
    if (!filtered.length) {
      showToast('No leads to export', 'error');
      return;
    }
    const headers = ['ID', 'Name', 'Company', 'Email', 'Status', 'Priority', 'Assigned To', 'Budget'];
    const rows = filtered.map((l) => [l.id, l.name, l.company, l.email, l.status, l.priority, l.assignedTo, l.budget]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tijarat-ai-leads-export.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV export downloaded');
  }
})();
