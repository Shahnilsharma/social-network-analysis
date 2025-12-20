# Social Network Analysis & Community Detection Project – Detailed Overview

## 1. Project Summary
A modern, interactive web application that enables users to explore, analyze, and visualize social networks. It supports community detection using several state‑of‑the‑art graph algorithms and provides a rich set of centrality metrics. The platform is built with a **FastAPI** backend and a **React** frontend, offering a responsive UI that works on both desktop and mobile devices.

## 2. Core Features
- **Interactive Graph Visualization** – Force‑directed layout with zoom, pan, and node selection.
- **Community Detection** – Louvain, Girvan‑Newman, and Label Propagation algorithms.
- **Network Metrics** – Degree, Betweenness, Closeness, PageRank, Clustering Coefficient.
- **Real‑world Datasets** – Zachary’s Karate Club, Les Misérables character network, and customizable random Barabási‑Albert graphs.
- **Responsive Design** – Works seamlessly across screen sizes.
- **Production‑Ready** – Comprehensive testing, error handling, and Docker support.

## 3. Technology Stack
| Layer | Technology | Purpose |
|-------|------------|---------|
| **Backend** | FastAPI (Python) | REST API, automatic OpenAPI docs |
| | Uvicorn | ASGI server for high‑performance async I/O |
| | NetworkX | Graph data structures and algorithms |
| | python‑louvain | Louvain community detection implementation |
| | NumPy, Pandas, SciPy | Scientific computing, data manipulation |
| **Frontend** | React 18 | Component‑based UI |
| | Vite | Fast development server and bundler |
| | D3.js & react‑force‑graph‑2d | WebGL‑accelerated graph rendering |
| | Tailwind CSS | Utility‑first styling, dark mode |
| | Axios | HTTP client for API calls |

## 4. System Architecture
```
┌─────────────────────┐          ┌─────────────────────┐
│   React Frontend    │◄───────►│   FastAPI Backend   │
│   (Port 5173)      │   HTTP   │   (Port 8000)       │
└─────────────────────┘          └─────────────────────┘
        │                               │
        ▼                               ▼
   ┌─────────────┐               ┌─────────────┐
   │  UI Layer   │               │  API Layer  │
   └─────────────┘               └─────────────┘
        │                               │
        ▼                               ▼
   ┌─────────────┐               ┌─────────────┐
   │  Business   │               │   Data      │
   │   Logic    │               │   Layer     │
   └─────────────┘               └─────────────┘
        │                               │
        ▼                               ▼
   ┌─────────────────────────────────────────────┐
   │   NetworkX Graphs, NumPy/SciPy computations │
   └─────────────────────────────────────────────┘
```

## 5. Algorithms Detail
| Algorithm | Description | Complexity | Typical Use‑Case |
|-----------|-------------|------------|-----------------|
| **Louvain** | Modularity‑based hierarchical clustering | O(n log n) | Large networks, fast community detection |
| **Girvan‑Newman** | Edge betweenness removal, produces hierarchical splits | O(m² n) | Small to medium graphs where hierarchical insight is needed |
| **Label Propagation** | Nodes adopt the most frequent label among neighbors | O(m) | Very large graphs where speed is critical |

## 6. Available Datasets
- **Zachary’s Karate Club** – 34 nodes, 78 edges; classic benchmark for community detection.
- **Les Misérables** – 77 nodes, 254 edges; character co‑appearance network from the novel.
- **Random Graphs** – Barabási‑Albert model; size and parameters are user‑configurable.

## 7. User Interface Highlights
- Force‑directed graph with smooth WebGL rendering.
- Click a node to open a side panel showing all computed metrics.
- Community colors provide instant visual grouping.
- Keyboard navigation (←/→) and on‑screen arrows for slide‑style browsing.
- Mobile‑friendly layout with touch‑enabled pan/zoom.

## 8. API Endpoints
| Method | Path | Description |
|--------|------|-------------|
| **POST** | `/generate-graph` | Generate a random Barabási‑Albert graph (params: `nodes`, `edges_per_node`). |
| **POST** | `/load-dataset` | Load one of the built‑in real‑world datasets (`karate_club`, `les_miserables`). |
| **GET** | `/graph-data` | Retrieve the current graph (nodes & links) as JSON. |
| **GET** | `/analyze` | Run community detection (`algorithm` query) and return metrics. |

## 9. Performance & Scalability
- **Rendering** – WebGL via `react-force-graph-2d` for 60 fps on typical browsers.
- **Backend** – Async FastAPI + Uvicorn, gzip compression enabled.
- **Scalability Limits**
  - Random Graphs: up to ~500 nodes (UI remains fluid).
  - Louvain: 10 k+ nodes (algorithmic efficiency).
  - Label Propagation: 100 k+ nodes (linear time).

## 10. Testing & Quality Assurance
- **Backend** – `pytest` with 100 % endpoint coverage, includes edge‑case tests for each algorithm.
- **Frontend** – `Vitest` component tests, snapshot testing for UI states.
- **Integration** – End‑to‑end tests using Cypress to verify full workflow.
- **CI/CD** – GitHub Actions run linting, tests, and build on every push.

## 11. Deployment Options
- **Docker** – Multi‑stage Dockerfile builds a lightweight image (`python:3.12‑slim` + `node:18‑alpine`).
- **Cloud** – Deploy to AWS ECS/Fargate, Google Cloud Run, or Azure App Service.
- **Heroku** – One‑click deployment via `heroku.yml`.
- **Self‑Hosted** – Run the backend with `uvicorn` and serve the static frontend via Nginx.

## 12. Use Cases
- **Social Media Analysis** – Identify influencers, community structures, and information flow.
- **Organizational Networks** – Visualize internal communication patterns.
- **Academic Research** – Teaching graph theory and network science.
- **Marketing** – Segment customers based on interaction graphs.
- **Fraud Detection** – Spot anomalous clusters in transaction networks.

## 13. Future Roadmap
- Export reports in PDF, CSV, and JSON formats.
- Add more community detection algorithms (e.g., Infomap, Leiden).
- Real‑time collaboration with shared graph sessions.
- Custom dataset upload UI with validation.
- Machine‑learning integration for predictive link analysis.

## 14. Documentation Overview
- **README.md** – Quick start guide, badges, and high‑level description.
- **INSTALLATION.md** – Detailed setup for Windows, macOS, Linux.
- **USER_GUIDE.md** – Step‑by‑step walkthrough with screenshots.
- **API.md** – Full endpoint reference with example requests/responses.
- **ARCHITECTURE.md** – Deep dive into system design (the diagram above).
- **DEPLOYMENT.md** – Instructions for Docker, cloud, and on‑premise deployment.
- **TESTING.md** – How to run unit, integration, and e2e tests.

---
*Prepared to be used as source material for a PowerPoint presentation. Each section can map to a slide or a group of slides.*
