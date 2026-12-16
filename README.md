# INDRA — Intelligent National Decision, Risk & Response Assistant

**Version**: V1 Prototype  
**Architecture**: 9-Layer Geopolitical Trigger-to-Downstream-Impact Architecture  
**Backend**: Python + FastAPI + SQLAlchemy (SQLite default / PostgreSQL + pgvector ready)  
**Frontend**: HTML5 + CSS3 + Vanilla JavaScript + Leaflet.js + Chart.js  

---

## 1. Project Overview

INDRA is an AI-assisted decision-support platform designed to detect significant global events, classify their potential cascading sectoral impacts on India, compute deterministic risk scores, retrieve supporting policy evidence, and present evidence-labelled response strategies.

> **Core Axiom**: *"Notice that we never claim to predict wars, earthquakes, or political events. We predict: Impact, Risk, Alternatives, and Best Actions."*

---

## 2. Implemented Architecture (Aligning with Blueprint v2)

INDRA implements the full 9-layer system design:
1. **Layer 1 — Geopolitical / Global Event Layer**: Ingests real-world geopolitical triggers (maritime disruptions, trade restrictions, export bans, outbreaks).
2. **Layer 2 — Event Classification & Sector Impact Mapping**: Automatically maps triggers to **Energy**, **Agriculture**, and **Healthcare** without requiring users to guess affected sectors.
3. **Layer 3 — India Exposure & Impact Analysis**: Calculates national exposure using Indian trade dependency stats (e.g. 86.5% crude import reliance, 55% Hormuz passage, 32% fertilizer import vulnerability, 68% active pharmaceutical ingredient import exposure).
4. **Layer 4 — Evidence / RAG Knowledge Layer**: Bifurcated into **Impact Knowledge** (dependencies and vulnerabilities) and **Response Knowledge** (emergency protocols, strategic petroleum reserves, NBS buffer stocking).
5. **Layer 5 — Deterministic Python Risk Engine**:
   $$\text{Risk} = 0.25 \times \text{Severity} + 0.25 \times \text{Exposure} + 0.20 \times \text{Dependency} + 0.15 \times \text{Duration} + 0.15 \times \text{Urgency}$$
   *Normalized to 0–100. Strictly decoupled from Confidence (0–100%).*
6. **Layer 6 — Response Engine & Evidence Hierarchy**:
   * `DOCUMENTED`: Backed by official government SOPs and publications.
   * `DATA-DERIVED`: Empirical alternatives (e.g. Ranked Alternative Suppliers & Logistics Bypasses).
   * `ANALYTICAL`: AI-synthesized policy options requiring validation.
   * `INSUFFICIENT_EVIDENCE`: Anti-hallucination safeguard when evidence is lacking.
7. **Layer 7 — AI Agent / Orchestration**: Ingestion, classification, RAG retrieval, and alternative recommendation services.
8. **Layer 8 — FastAPI API Layer**: Clean JSON REST endpoints.
9. **Layer 9 — Interactive Presentation Layer**: Responsive, dark-mode glassmorphic dashboard with Leaflet.js India map and simulation controls.

---

## 3. Directory Layout

```
INDRA/
├── backend/
│   ├── main.py                  # FastAPI server entry point & static file serving
│   ├── api/
│   │   ├── routes.py            # REST API endpoints (/events, /risk, /simulate, /rag/query)
│   ├── models/
│   │   ├── database_models.py   # SQLAlchemy ORM models (events, impacts, risk, responses)
│   │   ├── schemas.py           # Pydantic validation schemas
│   ├── database/
│   │   ├── session.py           # Database connection & migrations (PostgreSQL/SQLite)
│   ├── risk/
│   │   ├── engine.py            # Deterministic V1 risk scoring & decoupled confidence
│   ├── services/
│   │   ├── sector_classifier.py # Dynamic trigger-to-sector classifier
│   │   ├── impact_analyzer.py   # Strategic India exposure & state vulnerability analyzer
│   │   ├── response_engine.py   # Alternative supplier & route recommendation engine
│   │   ├── simulation.py        # Cascading 7/14/30-day scenario simulation engine
│   ├── rag/
│   │   ├── knowledge_store.py   # Grounded government knowledge store with citation retrieval
├── frontend/
│   ├── index.html               # Executive National Overview & Real-Time Threat Feed
│   ├── dashboard.html           # Sector Drilldowns (Energy, Agriculture, Healthcare)
│   ├── event.html               # Event Detail & Cascading Scenario Simulator
│   ├── chatbot.html             # Policy RAG Assistant with Authoritative Citations
│   ├── css/
│   │   ├── style.css            # Dark glassmorphic design system
│   ├── js/
│   │   ├── api.js               # Frontend API client
│   │   ├── map.js               # Leaflet.js geospatial map & chokepoint routes
│   │   ├── dashboard.js         # Reactive UI controller
├── data/
│   ├── simulation_events.json   # Pre-packaged verified demonstration scenarios
├── tests/
│   ├── test_indra.py            # Full unit & integration test suite
├── .env.example                 # Configuration template
├── requirements.txt             # Python dependencies
└── README.md                    # Project documentation
```

---

## 4. How to Run Locally

### 1. Start the Backend & Dashboard Server
```bash
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```

### 2. Access the Application in Your Browser
* **Executive Overview**: [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
* **Sector Intelligence**: [http://127.0.0.1:8000/dashboard](http://127.0.0.1:8000/dashboard)
* **Scenario Simulator**: [http://127.0.0.1:8000/event](http://127.0.0.1:8000/event)
* **Policy RAG Assistant**: [http://127.0.0.1:8000/chatbot](http://127.0.0.1:8000/chatbot)
* **Interactive API Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### 3. Run the Test Suite
```bash
python tests/test_indra.py
```
