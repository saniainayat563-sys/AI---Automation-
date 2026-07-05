/* ============================================================
   DASHBOARD PAGE LOGIC
   Renders KPI cards, a lightweight canvas line chart, automation
   workflow status, recent activity and the urgent follow-ups table
   — all from data/sample_dashboard.json (+ leads for the table).
   ============================================================ */

(async function () {
  const dash = await loadData('data/sample_dashboard.json', '__DASHBOARD_FALLBACK');
  if (!dash) return;

  renderKpis(dash.kpis);
  drawTrendChart(dash.revenueTrend);
  renderWorkflows(dash.automationWorkflows);
  renderActivity(dash.recentActivity);
  renderFollowUps(dash.urgentFollowUps);
  renderPipelineStats(dash.pipelineStats);
  wireToggle();

  function renderKpis(kpis) {
    const map = [
      ['totalLeads', 'kpi-total-leads'],
      ['qualifiedLeads', 'kpi-qualified-leads'],
      ['activeProposals', 'kpi-active-proposals'],
      ['pendingTasks', 'kpi-pending-tasks'],
    ];
    map.forEach(([key, id]) => {
      const el = document.getElementById(id);
      if (!el) return;
      const d = kpis[key];
      el.querySelector('.kpi-value').textContent = d.value.toLocaleString();
      const trendEl = el.querySelector('.kpi-trend');
      trendEl.textContent = d.delta;
      trendEl.className = 'kpi-trend ' + (d.trend === 'down' ? 'down' : 'up');
    });
  }

  function drawTrendChart(trend) {
    const canvas = document.getElementById('trendChart');
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    const w = rect.width, h = rect.height, pad = 28;

    const allVals = [...trend.revenue, ...trend.leads];
    const max = Math.max(...allVals) * 1.15;
    const min = 0;
    const stepX = (w - pad * 2) / (trend.labels.length - 1);

    function toXY(vals, i) {
      const x = pad + i * stepX;
      const y = h - pad - ((vals[i] - min) / (max - min)) * (h - pad * 2);
      return [x, y];
    }

    function drawLine(vals, color, fill) {
      ctx.beginPath();
      vals.forEach((v, i) => {
        const [x, y] = toXY(vals, i);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.lineJoin = 'round';
      ctx.stroke();

      if (fill) {
        const [lastX] = toXY(vals, vals.length - 1);
        const [firstX] = toXY(vals, 0);
        ctx.lineTo(lastX, h - pad);
        ctx.lineTo(firstX, h - pad);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, color + '33');
        grad.addColorStop(1, color + '00');
        ctx.fillStyle = grad;
        ctx.fill();
      }
      // dots
      vals.forEach((v, i) => {
        const [x, y] = toXY(vals, i);
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      });
    }

    // gridlines
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad + (i * (h - pad * 2)) / 4;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(w - pad, y);
      ctx.stroke();
    }

    drawLine(trend.revenue, '#E7A93C', true);
    drawLine(trend.leads, '#4C8CF5', false);

    // x labels
    ctx.fillStyle = '#7C8398';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    trend.labels.forEach((label, i) => {
      const [x] = toXY(trend.revenue, i);
      if (i % 2 === 0) ctx.fillText(label, x, h - 6);
    });
  }

  function renderWorkflows(list) {
    const el = document.getElementById('workflowList');
    if (!el) return;
    const colors = { active: 'var(--success)', running: 'var(--gold)' };
    el.innerHTML = list
      .map(
        (w) => `
      <div class="workflow-item">
        <span class="workflow-dot" style="background:${colors[w.state] || 'var(--info)'}"></span>
        <div>
          <div class="name">${w.name}</div>
          <div class="status ${w.state === 'running' ? 'running' : ''}">${w.status}</div>
        </div>
      </div>`
      )
      .join('');
  }

  function renderActivity(list) {
    const el = document.getElementById('activityList');
    if (!el) return;
    el.innerHTML = list
      .map(
        (a) => `
      <div class="activity-item">
        <span class="activity-dot"></span>
        <div>
          <div class="txt">${a.text}</div>
          <time>${a.time}</time>
        </div>
      </div>`
      )
      .join('');
  }

  function renderFollowUps(list) {
    const el = document.getElementById('followUpsBody');
    if (!el) return;
    el.innerHTML = list
      .map((f) => {
        const badge =
          f.priority === 'High' ? 'badge-high' : f.priority === 'Medium' ? 'badge-medium' : 'badge-low';
        return `
        <tr>
          <td class="cell-name">${f.client}<div class="cell-sub">${f.contact}</div></td>
          <td>${f.lastActivity}</td>
          <td><span class="badge ${badge}">${f.priority}</span></td>
          <td>
            <div class="confidence-bar"><span style="width:${f.probability}%"></span></div>
            <div class="confidence-label">${f.probability}% AI confidence</div>
          </td>
          <td>
            <div class="row-actions">
              <button class="icon-btn" title="Email" onclick="showToast('Opening email composer (demo)…','info')">✉</button>
              <button class="icon-btn" title="More" onclick="showToast('More actions coming soon (demo)','info')">⋮</button>
            </div>
          </td>
        </tr>`;
      })
      .join('');
  }

  function renderPipelineStats(stats) {
    const map = {
      convStatVal: stats.conversionRate,
      convStatDelta: stats.conversionDelta,
      respStatVal: stats.avgResponseTime,
      respStatDelta: stats.responseDelta,
      pipeStatVal: stats.totalPipelineValue,
      pipeStatDelta: stats.pipelineDelta,
    };
    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    });
  }

  function wireToggle() {
    const buttons = document.querySelectorAll('.toggle-group button');
    buttons.forEach((btn) =>
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      })
    );
  }
})();
