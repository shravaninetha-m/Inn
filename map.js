// INDRA Geospatial Intelligence Module (Leaflet.js) - Clean Map Theme
let indraMap = null;
let stateLayerGroup = null;

function initIndraMap(containerId = "map") {
  if (indraMap) return;

  const mapEl = document.getElementById(containerId);
  if (!mapEl) return;

  // Centered on India
  indraMap = L.map(containerId, {
    center: [21.5, 78.9],
    zoom: 5,
    minZoom: 4,
    maxZoom: 9,
    zoomControl: true
  });

  // Clean, crisp standard map tiles (CartoDB Positron)
  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; <a href="https://carto.com/">CARTO</a> & OpenStreetMap',
    subdomains: "abcd",
    maxZoom: 19
  }).addTo(indraMap);

  stateLayerGroup = L.layerGroup().addTo(indraMap);
  loadStateVulnerabilityMarkers();
}

async function loadStateVulnerabilityMarkers() {
  try {
    const states = await INDRA_API.getStateRiskData();
    stateLayerGroup.clearLayers();

    states.forEach(st => {
      let color = "#2563eb";
      let fillColor = "#2563eb";
      let radius = 200000;

      if (st.risk_level === "CRITICAL") {
        color = "#dc2626";
        fillColor = "#dc2626";
        radius = 240000;
      } else if (st.risk_level === "HIGH") {
        color = "#d97706";
        fillColor = "#d97706";
        radius = 210000;
      }

      const circle = L.circle([st.lat, st.lng], {
        color: color,
        fillColor: fillColor,
        fillOpacity: 0.18,
        weight: 1.5,
        radius: radius
      }).addTo(stateLayerGroup);

      const popupContent = `
        <div style="font-family: 'Inter', sans-serif; color: #0f172a; min-width: 200px; font-size: 0.85rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <strong style="font-size: 0.95rem;">${st.state}</strong>
            <span style="font-size: 0.72rem; padding: 1px 5px; border-radius: 3px; background: ${st.risk_level === 'CRITICAL' ? '#fee2e2' : (st.risk_level === 'HIGH' ? '#fef3c7' : '#dbeafe')}; color: ${color}; font-weight: 600;">
              ${st.risk_level} (${st.score})
            </span>
          </div>
          <div style="margin: 4px 0; color: #475569; font-size: 0.8rem; line-height: 1.4;">
            ${st.exposure}
          </div>
          ${st.ports.length > 0 ? `<div style="margin-top: 4px; font-size: 0.76rem; color: #64748b;"><strong>Ports:</strong> ${st.ports.join(", ")}</div>` : ''}
        </div>
      `;

      circle.bindPopup(popupContent);
    });

    drawMaritimeCorridors();
  } catch (err) {
    console.error("Error loading map markers:", err);
  }
}

function drawMaritimeCorridors() {
  const hormuzToGujarat = [
    [26.5667, 56.2500], // Strait of Hormuz
    [24.0000, 62.0000], // Northern Arabian Sea
    [22.4000, 69.0000]  // Vadinar / Mundra Port
  ];

  const polyline = L.polyline(hormuzToGujarat, {
    color: "#1e40af",
    weight: 2,
    dashArray: "5, 5",
    opacity: 0.75
  }).addTo(stateLayerGroup);

  polyline.bindPopup(`
    <div style="color: #0f172a; font-family: 'Inter', sans-serif; font-size: 0.82rem;">
      <strong>Maritime Inflow Route:</strong> Persian Gulf &rarr; Vadinar (Gujarat)<br>
      <span style="color: #64748b;">Handles ~55% of national crude oil shipments.</span>
    </div>
  `);
}
