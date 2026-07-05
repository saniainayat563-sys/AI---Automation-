/* ============================================================
   PROPOSAL PREVIEW PAGE LOGIC
   Renders a proposal document from data/sample_proposals.json.
   Supports ?lead=LD-XXXX (matches proposal.leadId) or
   ?proposal=PR-XXXX; defaults to the first proposal in the set.
   ============================================================ */

(async function () {
  const proposals = (await loadData('data/sample_proposals.json', '__PROPOSALS_FALLBACK')) || [];
  if (!proposals.length) return;

  const params = new URLSearchParams(window.location.search);
  const leadId = params.get('lead');
  const proposalId = params.get('proposal');

  let proposal =
    proposals.find((p) => p.id === proposalId) || proposals.find((p) => p.leadId === leadId) || proposals[0];

  renderProposal(proposal);
  renderSwitcher(proposals, proposal.id);

  function currency(n) {
    return '$' + n.toLocaleString();
  }

  function renderProposal(p) {
    setText('proposalIdBadge', `Proposal Document #${p.id}`);
    document.title = `${p.clientName} Proposal — Tijarat AI`;

    const titleParts = p.title.split(p.clientName);
    document.getElementById('proposalTitle').innerHTML =
      titleParts.length === 2 ? `${titleParts[0]}<span class="accent">${p.clientName}</span>${titleParts[1]}` : p.title;
    setText('proposalSubtitle', p.subtitle);
    setText('problemText', p.problem);
    document.getElementById('solutionList').innerHTML = p.solution
      .split('. ')
      .filter(Boolean)
      .map((s) => `<li>${s.trim().replace(/\.$/, '')}.</li>`)
      .join('');

    document.getElementById('toolsGrid').innerHTML = p.tools
      .map(
        (t) => `
      <div class="tool-card">
        <div class="tool-icon">⚙</div>
        <div><h4>${t.name}</h4><p>${t.description}</p></div>
      </div>`
      )
      .join('');

    document.getElementById('roadmapGrid').innerHTML = p.timeline
      .map(
        (t, i) => `
      <div class="roadmap-step ${i === p.timeline.length - 1 ? 'active' : ''}">
        <div class="num">${t.week}</div>
        <h4>${t.title}</h4>
        <p>${t.description}</p>
      </div>`
      )
      .join('');

    const rows = p.costEstimate
      .map((c) => `<tr><td>${c.item}</td><td style="text-align:right;">${c.cost ? currency(c.cost) : 'Included'}</td></tr>`)
      .join('');
    document.getElementById('costBody').innerHTML =
      rows + `<tr class="invest-total"><td>Total investment</td><td style="text-align:right;">${currency(p.totalCost)}</td></tr>`;

    setText('proposalStatus', p.status);
  }

  function renderSwitcher(list, activeId) {
    const el = document.getElementById('proposalSwitcher');
    if (!el) return;
    el.innerHTML = list
      .map(
        (p) =>
          `<option value="${p.id}" ${p.id === activeId ? 'selected' : ''}>${p.clientName} — ${p.id}</option>`
      )
      .join('');
    el.addEventListener('change', () => {
      const next = list.find((p) => p.id === el.value);
      if (next) {
        renderProposal(next);
        history.replaceState(null, '', `proposal.html?proposal=${next.id}`);
      }
    });
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  document.getElementById('printProposal')?.addEventListener('click', () => window.print());
})();
