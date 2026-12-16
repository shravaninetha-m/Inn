// INDRA API Client Layer
const API_BASE = "/api";

const INDRA_API = {
  async getEvents() {
    const res = await fetch(`${API_BASE}/events`);
    if (!res.ok) throw new Error("Failed to fetch events");
    return await res.json();
  },

  async getEventDetail(id) {
    const res = await fetch(`${API_BASE}/events/${id}`);
    if (!res.ok) throw new Error("Failed to fetch event detail");
    return await res.json();
  },

  async injectEvent(eventPayload) {
    const res = await fetch(`${API_BASE}/events/inject`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(eventPayload)
    });
    if (!res.ok) throw new Error("Failed to inject event");
    return await res.json();
  },

  async getRiskAggregate() {
    const res = await fetch(`${API_BASE}/risk`);
    if (!res.ok) throw new Error("Failed to fetch aggregate risk");
    return await res.json();
  },

  async simulateScenario(payload) {
    const res = await fetch(`${API_BASE}/simulate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Failed to run scenario simulation");
    return await res.json();
  },

  async getSuppliers(commodity = "crude_oil") {
    const res = await fetch(`${API_BASE}/suppliers?commodity=${commodity}`);
    if (!res.ok) throw new Error("Failed to fetch suppliers");
    return await res.json();
  },

  async getRoutes() {
    const res = await fetch(`${API_BASE}/routes`);
    if (!res.ok) throw new Error("Failed to fetch routes");
    return await res.json();
  },

  async queryRAG(question, sector = null, knowledgeType = null) {
    const res = await fetch(`${API_BASE}/rag/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, sector, knowledge_type: knowledgeType })
    });
    if (!res.ok) throw new Error("Failed to query RAG knowledge base");
    return await res.json();
  },

  async getStateRiskData() {
    const res = await fetch(`${API_BASE}/states`);
    if (!res.ok) throw new Error("Failed to fetch state risk data");
    return await res.json();
  }
};
