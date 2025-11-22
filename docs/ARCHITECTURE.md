# Architecture Documentation

This document describes the technical architecture of the Social Network Analysis application.

## System Overview

The application follows a modern client-server architecture with clear separation of concerns:

```
┌──────────────────────────────────────────────────────────┐
│                     User Browser                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │           React Frontend (Port 5173)               │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐ │  │
│  │  │  UI      │  │  State   │  │  Visualization   │ │  │
│  │  │Components│  │Management│  │  (D3/ForceGraph) │ │  │
│  │  └──────────┘  └──────────┘  └──────────────────┘ │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
                         │
                         │ HTTP/JSON
                         ▼
┌──────────────────────────────────────────────────────────┐
│              FastAPI Backend (Port 8000)                  │
│  ┌────────────────────────────────────────────────────┐  │
│  │                  API Layer                         │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐ │  │
│  │  │ Endpoints│  │Validation│  │  CORS Middleware │ │  │
│  │  └──────────┘  └──────────┘  └──────────────────┘ │  │
│  └────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────┐  │
│  │              Business Logic Layer                  │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐ │  │
│  │  │  Graph   │  │Community │  │    Metrics       │ │  │
│  │  │Generation│  │Detection │  │  Calculation     │ │  │
│  │  └──────────┘  └──────────┘  └──────────────────┘ │  │
│  └────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────┐  │
│  │                 Data Layer                         │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐ │  │
│  │  │ NetworkX │  │  Louvain │  │  NumPy/SciPy     │ │  │
│  │  │  Graphs  │  │Algorithm │  │  Computations    │ │  │
│  │  └──────────┘  └──────────┘  └──────────────────┘ │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

## Technology Stack

### Frontend

#### Core Framework
- **React 18.2** - Component-based UI library
  - Hooks for state management
  - Functional components
  - Virtual DOM for performance

#### Build Tools
- **Vite 5.0** - Next-generation frontend tooling
  - Fast HMR (Hot Module Replacement)
  - Optimized production builds
  - ES modules support

#### Visualization
- **react-force-graph-2d 1.25** - Graph rendering
  - WebGL-accelerated rendering
  - Force-directed layout
  - Interactive controls
- **D3.js 7.8** - Data visualization primitives
  - Force simulation
  - Color scales
  - Data transformations

#### Styling
- **Tailwind CSS 3.4** - Utility-first CSS framework
  - Custom design system
  - Responsive utilities
  - JIT compiler

#### HTTP Client
- **Axios 1.6** - Promise-based HTTP client
  - Request/response interceptors
  - Automatic JSON transformation
  - Error handling

### Backend

#### Web Framework
- **FastAPI 0.121** - Modern Python web framework
  - Automatic API documentation (OpenAPI)
  - Type hints and validation
  - Async support
  - High performance

#### ASGI Server
- **Uvicorn 0.38** - Lightning-fast ASGI server
  - Async I/O
  - WebSocket support
  - Production-ready

#### Graph Analysis
- **NetworkX 3.5** - Graph algorithms library
  - Graph data structures
  - Centrality algorithms
  - Path finding
  - Graph generators

#### Community Detection
- **python-louvain 0.16** - Louvain method implementation
  - Modularity optimization
  - Fast community detection
  - Hierarchical communities

#### Scientific Computing
- **NumPy 2.3** - Numerical computing
  - Array operations
  - Linear algebra
  - Random number generation
- **SciPy 1.16** - Scientific algorithms
  - Optimization
  - Statistics
  - Sparse matrices
- **Pandas 2.3** - Data manipulation
  - DataFrames
  - Data analysis
  - CSV/JSON I/O

#### Data Validation
- **Pydantic 2.12** - Data validation
  - Type checking
  - Serialization
  - Settings management

## Component Architecture

### Frontend Components

#### App.jsx (Main Component)
```
App
├── Header
│   └── Title + Subtitle
├── Sidebar (Left)
│   ├── DataSourcePanel
│   │   ├── DatasetSelector
│   │   ├── NodeCountSlider
│   │   └── LoadButton
│   ├── AnalysisPanel
│   │   ├── AlgorithmSelector
│   │   └── AnalyzeButton
│   ├── MetricsPanel
│   │   └── MetricsDisplay
│   └── LegendPanel
│       └── CommunityColors
├── GraphVisualization
│   └── ForceGraph2D
│       ├── Nodes
│       ├── Links
│       └── Canvas
└── NodeDetailsPanel (Right)
    ├── NodeInfo
    ├── InfluenceBar
    └── MetricsGrid
```

#### State Management

```javascript
// Graph data state
const [graphData, setGraphData] = useState({
  nodes: [],
  links: []
});

// Analysis results
const [metrics, setMetrics] = useState(null);

// UI state
const [loading, setLoading] = useState(false);
const [selectedNode, setSelectedNode] = useState(null);

// User controls
const [dataset, setDataset] = useState('random');
const [algorithm, setAlgorithm] = useState('louvain');
const [nodeCount, setNodeCount] = useState(100);
```

### Backend Architecture

#### API Layer (`main.py`)

```python
FastAPI Application
├── Middleware
│   └── CORS
├── Endpoints
│   ├── GET /
│   ├── POST /generate-graph
│   ├── POST /load-dataset
│   ├── GET /graph-data
│   └── GET /analyze
└── Global State
    └── G (NetworkX Graph)
```

#### Data Flow

```
Request → Endpoint → Validation → Business Logic → Response
   │          │           │              │              │
   │          │           │              │              │
   └─ HTTP    └─ Route    └─ Pydantic   └─ NetworkX   └─ JSON
```

## Data Models

### Graph Data Structure

**NetworkX Graph (Backend):**
```python
G = nx.Graph()

# Node attributes
G.nodes[node_id] = {
    'name': str,
    'influence': float,
    'community': int,
    'degree_centrality': float,
    'betweenness_centrality': float,
    'closeness_centrality': float,
    'pagerank': float,
    'clustering': float
}

# Edge structure
G.edges = [(source_id, target_id), ...]
```

**JSON Format (API):**
```json
{
  "nodes": [
    {
      "id": 0,
      "name": "User 0",
      "influence": 0.742,
      "community": 0,
      "degree_centrality": 0.234,
      "betweenness_centrality": 0.156,
      "closeness_centrality": 0.421,
      "pagerank": 0.012,
      "clustering": 0.333
    }
  ],
  "links": [
    {"source": 0, "target": 1}
  ]
}
```

## Algorithms

### Community Detection

#### Louvain Method
```
Input: Graph G
Output: Partition of nodes into communities

1. Initialize: Each node in its own community
2. Repeat:
   a. For each node:
      - Try moving to neighbor communities
      - Keep move that maximizes modularity
   b. Build new graph with communities as nodes
3. Until: No improvement in modularity

Time Complexity: O(n log n)
Space Complexity: O(n + m)
```

#### Girvan-Newman
```
Input: Graph G
Output: Hierarchical community structure

1. Calculate edge betweenness for all edges
2. Remove edge with highest betweenness
3. Recalculate betweenness
4. Repeat until desired number of communities

Time Complexity: O(m²n)
Space Complexity: O(n + m)
```

#### Label Propagation
```
Input: Graph G
Output: Community labels

1. Initialize: Each node gets unique label
2. Repeat:
   For each node (random order):
      - Adopt most common label among neighbors
3. Until: Labels stabilize

Time Complexity: O(m)
Space Complexity: O(n)
```

### Centrality Metrics

#### Degree Centrality
```
C_D(v) = degree(v) / (n - 1)

Where:
- degree(v) = number of edges connected to v
- n = total number of nodes
```

#### Betweenness Centrality
```
C_B(v) = Σ(σ_st(v) / σ_st)

Where:
- σ_st = number of shortest paths from s to t
- σ_st(v) = number of those paths passing through v
```

#### Closeness Centrality
```
C_C(v) = (n - 1) / Σ d(v, u)

Where:
- d(v, u) = shortest path distance from v to u
- n = total number of nodes
```

#### PageRank
```
PR(v) = (1-d)/n + d * Σ(PR(u) / L(u))

Where:
- d = damping factor (0.85)
- L(u) = number of outbound links from u
- n = total number of nodes
```

## Performance Considerations

### Frontend Optimization

1. **Virtual DOM** - React efficiently updates only changed elements
2. **Memoization** - `useMemo` for expensive computations
3. **Lazy Loading** - Components loaded on demand
4. **Canvas Rendering** - WebGL for graph visualization
5. **Debouncing** - User input throttling

### Backend Optimization

1. **Async I/O** - Non-blocking request handling
2. **Efficient Algorithms** - Optimized NetworkX implementations
3. **Memory Management** - In-memory graph storage
4. **Response Compression** - Gzip compression
5. **Connection Pooling** - Reuse HTTP connections

### Scalability Limits

| Component | Limit | Reason |
|-----------|-------|--------|
| Random Graph | 500 nodes | UI performance |
| Girvan-Newman | 200 nodes | Algorithm complexity |
| Louvain | 10,000+ nodes | Efficient algorithm |
| Label Propagation | 100,000+ nodes | Linear complexity |

## Security Architecture

### Frontend Security

1. **XSS Prevention** - React auto-escapes content
2. **HTTPS Only** - Secure communication
3. **Input Validation** - Client-side validation
4. **CSP Headers** - Content Security Policy

### Backend Security

1. **CORS** - Restricted origins
2. **Input Validation** - Pydantic models
3. **Rate Limiting** - API throttling
4. **Error Handling** - No sensitive data in errors

## Testing Strategy

### Frontend Tests
- **Unit Tests** - Component testing with Vitest
- **Integration Tests** - API integration tests
- **E2E Tests** - User workflow testing

### Backend Tests
- **Unit Tests** - Function testing with pytest
- **Integration Tests** - Endpoint testing
- **Performance Tests** - Load testing

## Deployment Architecture

### Development
```
localhost:5173 (Frontend) → localhost:8000 (Backend)
```

### Production
```
CDN → Frontend (Static) → Load Balancer → Backend Instances
                                              ↓
                                         Database (Optional)
```

## Future Enhancements

### Planned Features
1. **Persistent Storage** - Database integration
2. **User Authentication** - Login system
3. **Real-time Updates** - WebSocket support
4. **Export Functionality** - PDF/CSV reports
5. **Custom Datasets** - File upload
6. **Advanced Algorithms** - More detection methods

### Scalability Improvements
1. **Caching Layer** - Redis integration
2. **Message Queue** - Async processing
3. **Microservices** - Service decomposition
4. **CDN Integration** - Global distribution

---

**Architecture Version:** 1.0.0  
**Last Updated:** 2025-11-22
