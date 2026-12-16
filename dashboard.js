// INDRA - Modern Minimalist Luxe Dashboard Controller

document.addEventListener("DOMContentLoaded", () => {
  initIndraMap("map");
  loadDashboardData();
});

let currentEvents = [];

async function loadDashboardData() {
  try {
    const [riskData, events] = await Promise.all([
      INDRA_API.getRiskAggregate(),
      INDRA_API.getEvents()
    ]);

    currentEvents = events;
    renderMetrics(riskData, events);
    renderEventsFeed(events);
    renderRiskFactorDecomposition(events[0]?.risk_assessment);
    renderSectorCards(events[0]?.impacts || []);
    renderResponseActions(events);
  } catch (err) {
    console.error("Failed to load dashboard data:", err);
  }
}

function renderMetrics(risk, events) {
  const riskValEl = document.getElementById("metric-national-risk");
  const riskBadgeEl = document.getElementById("risk-badge");
  const confEl = document.getElementById("metric-confidence");
  const countEl = document.getElementById("metric-event-count");
  const countBadgeEl = document.getElementById("event-count-badge");
  const subDescEl = document.getElementById("risk-sub-desc");

  if (riskValEl) riskValEl.textContent = Math.round(risk.national_risk_score);
  if (confEl) confEl.textContent = `${risk.confidence_score}%`;
  if (countEl) countEl.textContent = events.length;
  if (countBadgeEl) countBadgeEl.textContent = `${events.length} ACTIVE`;

  if (riskBadgeEl) {
    if (risk.national_risk_score >= 80) {
      riskBadgeEl.textContent = "CRITICAL ALERT";
      riskBadgeEl.className = "badge badge-critical";
      if (subDescEl) subDescEl.textContent = "High probability of fuel price and shipping transit disruption.";
    } else if (risk.national_risk_score >= 65) {
      riskBadgeEl.textContent = "ELEVATED THREAT";
      riskBadgeEl.className = "badge badge-high";
      if (subDescEl) subDescEl.textContent = "Moderate supply disruption risks observed; buffer stocks active.";
    } else {
      riskBadgeEl.textContent = "NORMAL / SECURE";
      riskBadgeEl.className = "badge badge-low";
      if (subDescEl) subDescEl.textContent = "National supplies and transportation corridors operating stably.";
    }
  }
}

function renderEventsFeed(events) {
  const container = document.getElementById("events-container");
  if (!container) return;

  if (events.length === 0) {
    container.innerHTML = '<div style="padding: 2.5rem; text-align: center; color: var(--text-muted); font-size: 0.9rem;">No active global crises currently detected.</div>';
    return;
  }

  container.innerHTML = events.map(ev => {
    const riskScore = ev.risk_assessment ? ev.risk_assessment.national_risk_score : (ev.severity * 10);
    const badgeClass = riskScore >= 80 ? 'badge-critical' : (riskScore >= 65 ? 'badge-high' : 'badge-moderate');
    const badgeText = riskScore >= 80 ? 'High Impact' : (riskScore >= 65 ? 'Moderate Impact' : 'Low Impact');
    
    return `
      <div class="event-item" onclick="viewEventDetails(${ev.id})">
        <div class="event-item-header">
          <span class="event-item-title">${ev.title}</span>
          <span class="badge ${badgeClass}">${badgeText} (${riskScore.toFixed(0)})</span>
        </div>
        <div class="event-item-desc">${ev.description}</div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.65rem; font-size: 0.78rem; color: var(--text-muted);">
          <span>📍 ${ev.location || ev.domain}</span>
          <span style="color: var(--indigo-700); font-weight: 700;">Inspect Solutions &rarr;</span>
        </div>
      </div>
    `;
  }).join("");
}

function renderRiskFactorDecomposition(ra) {
  const container = document.getElementById("risk-factor-bars");
  if (!container) return;

  const factors = ra ? ra.factors : {
    severity: 8.5,
    exposure: 8.8,
    dependency: 9.2,
    duration: 7.5,
    urgency: 8.0
  };

  const factorDefs = [
    {
      name: "Crisis Severity",
      desc: "Disruption magnitude at origin",
      val: factors.severity,
      weight: "25%",
      color: "#be123c"
    },
    {
      name: "India's Direct Exposure",
      desc: "Sea lanes & import terminals involved",
      val: factors.exposure,
      weight: "25%",
      color: "#b45309"
    },
    {
      name: "National Import Reliance",
      desc: "Vulnerability to foreign supplies",
      val: factors.dependency,
      weight: "20%",
      color: "#4338ca"
    },
    {
      name: "Disruption Duration",
      desc: "Expected duration of chokepoint block",
      val: factors.duration,
      weight: "15%",
      color: "#475569"
    },
    {
      name: "Urgency to Act",
      desc: "Speed needed to release buffer reserves",
      val: factors.urgency,
      weight: "15%",
      color: "#6b21a8"
    }
  ];

  container.innerHTML = factorDefs.map(f => {
    const pct = (f.val / 10) * 100;
    return `
      <div class="factor-row">
        <div class="factor-label-wrap">
          <div>
            <span class="factor-name">${f.name}</span>
            <span class="factor-desc">&mdash; ${f.desc}</span>
          </div>
          <span style="font-family: var(--font-mono); font-weight: 700; color: var(--text-primary); font-size: 0.85rem;">
            ${f.val.toFixed(1)} / 10 <span style="color: var(--text-muted); font-size: 0.74rem; font-weight: 500;">(${f.weight})</span>
          </span>
        </div>
        <div class="factor-bar-bg">
          <div class="factor-bar-fill" style="width: ${pct}%; background-color: ${f.color};"></div>
        </div>
      </div>
    `;
  }).join("");
}

function renderSectorCards(impacts) {
  const container = document.getElementById("sector-cards");
  if (!container) return;

  const defaults = [
    {
      sector: "Energy & Fuel",
      sector_risk_score: 91.5,
      exposure_score: 8.8,
      dependency_score: 9.2,
      key_vulnerabilities: "Crude oil tanker shipments through the Persian Gulf face delay; spot shipping freight and war insurance rates rising.",
      affected_states: "Gujarat, Maharashtra, Kerala"
    },
    {
      sector: "Farming & Food Security",
      sector_risk_score: 72.0,
      exposure_score: 6.8,
      dependency_score: 7.5,
      key_vulnerabilities: "Secondary diesel freight escalation for produce trucks; overseas fertilizer shipment deliveries face logistical delays.",
      affected_states: "Punjab, Haryana, Uttar Pradesh"
    },
    {
      sector: "Medicine & Healthcare",
      sector_risk_score: 64.0,
      exposure_score: 5.5,
      dependency_score: 7.2,
      key_vulnerabilities: "Imported raw materials for antibiotics and cardiac formulations require monitoring; 90-day national buffer currently holds.",
      affected_states: "Telangana, Maharashtra, Gujarat"
    }
  ];

  const list = impacts.length > 0 ? impacts : defaults;

  const icons = {
    "Energy": "⚡ Energy & Fuel",
    "Energy & Fuel": "⚡ Energy & Fuel",
    "Agriculture": "🌾 Farming & Food",
    "Farming & Food Security": "🌾 Farming & Food",
    "Healthcare": "💊 Medicine & Healthcare",
    "Medicine & Healthcare": "💊 Medicine & Healthcare"
  };

  container.innerHTML = list.map(item => {
    const badgeColor = item.sector_risk_score >= 80 ? 'badge-critical' : (item.sector_risk_score >= 65 ? 'badge-high' : 'badge-moderate');
    const title = icons[item.sector] || item.sector;

    return `
      <div class="sector-box">
        <div class="sector-box-header">
          <span class="sector-name">${title}</span>
          <span class="badge ${badgeColor}">${item.sector_risk_score.toFixed(0)} / 100 Impact</span>
        </div>
        <div class="sector-impact-summary">
          ${item.key_vulnerabilities || 'Downstream ripple effects under continuous monitoring.'}
        </div>
        <div class="sector-stats">
          <span>Exposure: <strong>${item.exposure_score}/10</strong></span>
          <span>Dependency: <strong>${item.dependency_score}/10</strong></span>
          ${item.affected_states ? `<span>Key States: <strong>${item.affected_states}</strong></span>` : ''}
        </div>
      </div>
    `;
  }).join("");
}

function renderResponseActions(events) {
  const tbody = document.getElementById("responses-table-body");
  if (!tbody) return;

  let allResponses = [];
  events.forEach(ev => {
    if (ev.responses && ev.responses.length > 0) {
      ev.responses.forEach(r => {
        allResponses.push({ ...r, eventTitle: ev.title });
      });
    }
  });

  if (allResponses.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">No recommended responses currently pending.</td></tr>';
    return;
  }

  tbody.innerHTML = allResponses.map(r => {
    let tierBadge = '<span class="badge badge-policy">Official Policy SOP</span>';
    if (r.evidence_tier === 'DATA-DERIVED') tierBadge = '<span class="badge badge-market">Market Data</span>';
    else if (r.evidence_tier === 'ANALYTICAL') tierBadge = '<span class="badge badge-ai">Expert Strategy</span>';

    return `
      <tr>
        <td style="font-weight: 700; color: var(--text-primary);">${r.sector}</td>
        <td>
          <div style="font-weight: 700; color: var(--indigo-900); margin-bottom: 3px; font-size: 0.9rem;">${r.title}</div>
          <div style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.45;">${r.description}</div>
        </td>
        <td>${tierBadge}</td>
        <td style="font-size: 0.78rem; color: var(--text-muted);">${r.evidence_reference || 'Official Guidelines'}</td>
        <td style="font-family: var(--font-mono); font-weight: 700; color: var(--text-primary); text-align: center;">#${r.rank}</td>
      </tr>
    `;
  }).join("");
}

function viewEventDetails(id) {
  window.location.href = `/event?id=${id}`;
}

function openInjectModal() {
  document.getElementById("injectModal").classList.add("open");
}

function closeInjectModal() {
  document.getElementById("injectModal").classList.remove("open");
}

async function handleInjectSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById("btn-submit-inject");
  btn.textContent = "Analyzing Impact...";
  btn.disabled = true;

  const payload = {
    title: document.getElementById("inj-title").value,
    description: document.getElementById("inj-desc").value,
    event_type: document.getElementById("inj-type").value,
    severity: parseFloat(document.getElementById("inj-sev").value)
  };

  try {
    await INDRA_API.injectEvent(payload);
    closeInjectModal();
    document.getElementById("injectForm").reset();
    await loadDashboardData();
  } catch (err) {
    alert("Error injecting event: " + err.message);
  } finally {
    btn.textContent = "Analyze Impact on India";
    btn.disabled = false;
  }
}
