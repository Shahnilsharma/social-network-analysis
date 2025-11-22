# API Documentation

Complete API reference for the Social Network Analysis backend.

## Base URL

```
http://localhost:8000
```

## API Overview

The API provides endpoints for:
- Graph generation and dataset loading
- Community detection and analysis
- Network metrics calculation
- Graph data retrieval

All endpoints return JSON responses.

---

## Endpoints

### 1. Health Check

#### `GET /`

Check if the API is running.

**Request:**
```http
GET / HTTP/1.1
Host: localhost:8000
```

**Response:**
```json
{
  "message": "SNA API is running"
}
```

**Status Codes:**
- `200 OK` - API is operational

---

### 2. Generate Random Graph

#### `POST /generate-graph`

Generate a random Barabási-Albert scale-free network.

**Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `nodes` | integer | 100 | Number of nodes in the graph |
| `edges_per_node` | integer | 2 | Number of edges to attach from a new node |

**Request:**
```http
POST /generate-graph?nodes=150&edges_per_node=3 HTTP/1.1
Host: localhost:8000
```

**Response:**
```json
{
  "message": "Graph generated with 150 nodes and 444 edges"
}
```

**Status Codes:**
- `200 OK` - Graph generated successfully
- `422 Unprocessable Entity` - Invalid parameters

**Example (Python):**
```python
import requests

response = requests.post(
    "http://localhost:8000/generate-graph",
    params={"nodes": 150, "edges_per_node": 3}
)
print(response.json())
```

**Example (JavaScript):**
```javascript
const response = await fetch(
    'http://localhost:8000/generate-graph?nodes=150&edges_per_node=3',
    { method: 'POST' }
);
const data = await response.json();
console.log(data);
```

---

### 3. Load Dataset

#### `POST /load-dataset`

Load a pre-defined real-world network dataset.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `name` | string | Yes | Dataset name |

**Available Datasets:**

| Name | Description | Nodes | Edges |
|------|-------------|-------|-------|
| `karate_club` | Zachary's Karate Club | 34 | 78 |
| `les_miserables` | Les Misérables character network | 77 | 254 |

**Request:**
```http
POST /load-dataset?name=karate_club HTTP/1.1
Host: localhost:8000
```

**Response:**
```json
{
  "message": "Loaded karate_club dataset with 34 nodes and 78 edges"
}
```

**Status Codes:**
- `200 OK` - Dataset loaded successfully
- `404 Not Found` - Dataset name not recognized
- `422 Unprocessable Entity` - Missing or invalid parameters

**Example (Python):**
```python
response = requests.post(
    "http://localhost:8000/load-dataset",
    params={"name": "karate_club"}
)
print(response.json())
```

---

### 4. Get Graph Data

#### `GET /graph-data`

Retrieve the current graph structure and node attributes.

**Request:**
```http
GET /graph-data HTTP/1.1
Host: localhost:8000
```

**Response:**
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
    },
    ...
  ],
  "links": [
    {
      "source": 0,
      "target": 1
    },
    ...
  ]
}
```

**Response Fields:**

**Node Object:**
| Field | Type | Description |
|-------|------|-------------|
| `id` | integer | Unique node identifier |
| `name` | string | Node display name |
| `influence` | float | Random influence score (0-1) |
| `community` | integer | Community ID (after analysis) |
| `degree_centrality` | float | Degree centrality (after analysis) |
| `betweenness_centrality` | float | Betweenness centrality (after analysis) |
| `closeness_centrality` | float | Closeness centrality (after analysis) |
| `pagerank` | float | PageRank score (after analysis) |
| `clustering` | float | Clustering coefficient (after analysis) |

**Link Object:**
| Field | Type | Description |
|-------|------|-------------|
| `source` | integer | Source node ID |
| `target` | integer | Target node ID |

**Status Codes:**
- `200 OK` - Graph data retrieved successfully
- `404 Not Found` - No graph loaded

**Example (Python):**
```python
response = requests.get("http://localhost:8000/graph-data")
data = response.json()

print(f"Nodes: {len(data['nodes'])}")
print(f"Edges: {len(data['links'])}")
```

---

### 5. Analyze Graph

#### `GET /analyze`

Perform community detection and calculate network metrics.

**Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `algorithm` | string | `louvain` | Community detection algorithm |

**Available Algorithms:**

| Algorithm | Description | Best For | Speed |
|-----------|-------------|----------|-------|
| `louvain` | Modularity optimization | General purpose | Fast |
| `girvan_newman` | Edge betweenness | Small networks (<200 nodes) | Slow |
| `label_propagation` | Label propagation | Large networks | Very fast |

**Request:**
```http
GET /analyze?algorithm=louvain HTTP/1.1
Host: localhost:8000
```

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

**Status Codes:**
- `200 OK` - Analysis completed successfully
- `400 Bad Request` - Invalid algorithm or network too large
- `404 Not Found` - No graph loaded

**Error Response (Network Too Large):**
```json
{
  "detail": "Girvan-Newman is too slow for graphs > 200 nodes. Try Louvain."
}
```

**Example (Python):**
```python
# Analyze with Louvain
response = requests.get(
    "http://localhost:8000/analyze",
    params={"algorithm": "louvain"}
)
result = response.json()
print(f"Communities: {result['metrics']['communities_detected']}")

# Analyze with Label Propagation
response = requests.get(
    "http://localhost:8000/analyze",
    params={"algorithm": "label_propagation"}
)
```

---

## Complete Workflow Example

### Python

```python
import requests
import json

BASE_URL = "http://localhost:8000"

# 1. Generate a graph
print("Generating graph...")
response = requests.post(
    f"{BASE_URL}/generate-graph",
    params={"nodes": 100, "edges_per_node": 2}
)
print(response.json())

# 2. Analyze the graph
print("\nAnalyzing graph...")
response = requests.get(
    f"{BASE_URL}/analyze",
    params={"algorithm": "louvain"}
)
metrics = response.json()
print(f"Communities detected: {metrics['metrics']['communities_detected']}")

# 3. Get graph data
print("\nRetrieving graph data...")
response = requests.get(f"{BASE_URL}/graph-data")
graph = response.json()

# 4. Find most central node
nodes = graph['nodes']
most_central = max(nodes, key=lambda n: n['degree_centrality'])
print(f"\nMost central node: {most_central['name']}")
print(f"Degree centrality: {most_central['degree_centrality']:.3f}")
print(f"Community: {most_central['community']}")

# 5. Export to file
with open('network_analysis.json', 'w') as f:
    json.dump(graph, f, indent=2)
print("\nData exported to network_analysis.json")
```

### JavaScript

```javascript
const BASE_URL = 'http://localhost:8000';

async function analyzeNetwork() {
  // 1. Generate graph
  console.log('Generating graph...');
  let response = await fetch(
    `${BASE_URL}/generate-graph?nodes=100&edges_per_node=2`,
    { method: 'POST' }
  );
  let data = await response.json();
  console.log(data);

  // 2. Analyze graph
  console.log('\nAnalyzing graph...');
  response = await fetch(
    `${BASE_URL}/analyze?algorithm=louvain`
  );
  data = await response.json();
  console.log(`Communities: ${data.metrics.communities_detected}`);

  // 3. Get graph data
  console.log('\nRetrieving graph data...');
  response = await fetch(`${BASE_URL}/graph-data`);
  const graph = await response.json();

  // 4. Find most central node
  const mostCentral = graph.nodes.reduce((max, node) =>
    node.degree_centrality > max.degree_centrality ? node : max
  );
  console.log(`\nMost central: ${mostCentral.name}`);
  console.log(`Degree: ${mostCentral.degree_centrality.toFixed(3)}`);

  return graph;
}

analyzeNetwork();
```

---

## Error Handling

### Error Response Format

```json
{
  "detail": "Error message description"
}
```

### Common Errors

| Status Code | Error | Solution |
|-------------|-------|----------|
| 404 | Graph not found | Generate or load a graph first |
| 400 | Network too large | Use a different algorithm or smaller network |
| 400 | Unknown algorithm | Check algorithm name spelling |
| 422 | Invalid parameters | Verify parameter types and values |

---

## Rate Limiting

Currently, there are no rate limits. For production deployment, consider implementing rate limiting.

---

## CORS

CORS is enabled for all origins in development. For production, configure specific allowed origins in `main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],  # Specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Performance Considerations

### Algorithm Performance

| Algorithm | Time Complexity | Space Complexity | Max Recommended Nodes |
|-----------|----------------|------------------|----------------------|
| Louvain | O(n log n) | O(n + m) | 10,000+ |
| Girvan-Newman | O(m²n) | O(n + m) | 200 |
| Label Propagation | O(m) | O(n) | 100,000+ |

Where:
- n = number of nodes
- m = number of edges

### Response Times

Typical response times on modern hardware:

| Operation | 100 nodes | 1,000 nodes | 10,000 nodes |
|-----------|-----------|-------------|--------------|
| Generate | <10ms | <50ms | <500ms |
| Louvain | <50ms | <200ms | <2s |
| Get Data | <10ms | <50ms | <500ms |

---

## API Versioning

Current version: **v1** (implicit)

Future versions will use URL versioning:
- v1: `/api/v1/...`
- v2: `/api/v2/...`

---

## OpenAPI Documentation

Interactive API documentation is available at:

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

---

## Support

For API issues or questions:
- GitHub Issues: [Report a bug](https://github.com/yourusername/social-network-analysis/issues)
- Email: api-support@example.com

---

**API Version:** 1.0.0  
**Last Updated:** 2025-11-22
