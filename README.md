# Social Network Analysis & Community Detection Platform

[![Python](https://img.shields.io/badge/Python-3.12+-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.121+-green.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18.2+-61dafb.svg)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A modern, interactive web application for analyzing social networks using advanced graph algorithms. Detect communities, calculate centrality metrics, and visualize complex network structures with an intuitive interface.

![Application Preview](docs/images/preview.png)

## 🌟 Features

### Core Functionality
- **Interactive Graph Visualization** - Force-directed layout with zoom, pan, and node selection
- **Community Detection Algorithms**
  - Louvain Method (Modularity-based)
  - Girvan-Newman Algorithm (Edge betweenness)
  - Label Propagation (Fast, scalable)
- **Network Metrics**
  - Degree Centrality
  - Betweenness Centrality
  - Closeness Centrality
  - PageRank
  - Clustering Coefficient
- **Real-World Datasets**
  - Zachary's Karate Club
  - Les Misérables Character Network
  - Random Graph Generation (Barabási-Albert model)

### Technical Highlights
- **Modern Tech Stack** - FastAPI backend, React frontend
- **Real-time Analysis** - Instant metric calculation and visualization
- **Responsive Design** - Works on desktop and mobile devices
- **Production Ready** - Comprehensive testing and error handling
- **Scalable Architecture** - Handles networks with thousands of nodes

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Installation](#-installation)
- [Usage Guide](#-usage-guide)
- [API Documentation](#-api-documentation)
- [Architecture](#-architecture)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## 🚀 Quick Start

### Prerequisites
- Python 3.12 or higher
- Node.js 18.x or higher
- npm 9.x or higher

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/social-network-analysis.git
cd social-network-analysis
```

2. **Backend Setup**
```bash
cd backend
pip install -r requirements.txt
```

3. **Frontend Setup**
```bash
cd frontend
npm install
```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
python -m uvicorn main:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Access the application:** http://localhost:5173

## 📦 Installation

For detailed installation instructions for different operating systems, see [INSTALLATION.md](docs/INSTALLATION.md)

## 📖 Usage Guide

For a comprehensive user guide with screenshots and examples, see [USER_GUIDE.md](docs/USER_GUIDE.md)

### Basic Workflow

1. **Load Data** - Select a dataset or generate a random network
2. **Analyze** - Choose a community detection algorithm
3. **Explore** - Click nodes to view metrics, zoom and pan the graph
4. **Export** - Download analysis results (coming soon)

## 🔌 API Documentation

### Endpoints

#### `POST /generate-graph`
Generate a random Barabási-Albert graph.

**Parameters:**
- `nodes` (int): Number of nodes (default: 100)
- `edges_per_node` (int): Edges per new node (default: 2)

**Response:**
```json
{
  "message": "Graph generated with 100 nodes and 198 edges"
}
```

#### `POST /load-dataset`
Load a real-world dataset.

**Parameters:**
- `name` (str): Dataset name (`karate_club` or `les_miserables`)

**Response:**
```json
{
  "message": "Loaded karate_club dataset with 34 nodes and 78 edges"
}
```

#### `GET /graph-data`
Retrieve the current graph structure.

**Response:**
```json
{
  "nodes": [
    {"id": 0, "name": "User 0", "community": 0, ...},
    ...
  ],
  "links": [
    {"source": 0, "target": 1},
    ...
  ]
}
```

#### `GET /analyze`
Perform community detection and calculate metrics.

**Parameters:**
- `algorithm` (str): Algorithm to use (`louvain`, `girvan_newman`, or `label_propagation`)

**Response:**
```json
{
  "message": "Analysis complete",
  "metrics": {
    "nodes_analyzed": 100,
    "communities_detected": 5,
    "algorithm_used": "louvain"
  }
}
```

For complete API documentation, see [API.md](docs/API.md)

## 🏗️ Architecture

### System Overview

```
┌─────────────────┐         ┌─────────────────┐
│   React Frontend│◄────────┤  FastAPI Backend│
│   (Port 5173)   │  HTTP   │   (Port 8000)   │
└─────────────────┘         └─────────────────┘
        │                           │
        │                           │
    ┌───▼────┐                 ┌────▼─────┐
    │ D3.js  │                 │ NetworkX │
    │ Vite   │                 │ Louvain  │
    │Tailwind│                 │  Scipy   │
    └────────┘                 └──────────┘
```

### Technology Stack

**Backend:**
- FastAPI - Modern Python web framework
- NetworkX - Graph analysis library
- python-louvain - Community detection
- NumPy, Pandas, SciPy - Scientific computing

**Frontend:**
- React 18 - UI framework
- Vite - Build tool and dev server
- D3.js - Data visualization
- react-force-graph-2d - Graph rendering
- Tailwind CSS - Styling
- Axios - HTTP client

For detailed architecture documentation, see [ARCHITECTURE.md](docs/ARCHITECTURE.md)

## 💻 Development

### Project Structure

```
social-network-analysis/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── test_main.py         # Backend tests
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main React component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json         # Node dependencies
│   └── vite.config.js       # Vite configuration
├── docs/                    # Documentation
└── README.md               # This file
```

### Running Tests

**Backend Tests:**
```bash
cd backend
pytest
```

**Frontend Tests:**
```bash
cd frontend
npm test
```

For development guidelines, see [CONTRIBUTING.md](docs/CONTRIBUTING.md)

## 🚢 Deployment

### Production Build

**Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

For detailed deployment instructions (Docker, AWS, Heroku), see [DEPLOYMENT.md](docs/DEPLOYMENT.md)

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](docs/CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- NetworkX team for the excellent graph library
- FastAPI for the modern Python framework
- D3.js community for visualization tools
- Stanford Network Analysis Project (SNAP) for datasets

## 📞 Support

- **Documentation:** [docs/](docs/)
- **Issues:** [GitHub Issues](https://github.com/yourusername/social-network-analysis/issues)
- **Email:** support@example.com

## 🗺️ Roadmap

- [ ] Export analysis results (CSV, JSON, PDF)
- [ ] Additional community detection algorithms
- [ ] Real-time collaboration features
- [ ] Custom dataset upload
- [ ] Advanced filtering and search
- [ ] Network comparison tools
- [ ] Machine learning integration

---

**Built with ❤️ for network science enthusiasts**
