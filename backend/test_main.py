from fastapi.testclient import TestClient
from main import app
import pytest

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "SNA API is running"}

def test_generate_graph():
    response = client.post("/generate-graph?nodes=50&edges_per_node=2")
    assert response.status_code == 200
    data = response.json()
    assert "Graph generated" in data["message"]

def test_get_graph_data():
    # Ensure graph exists first
    client.post("/generate-graph?nodes=20&edges_per_node=1")
    response = client.get("/graph-data")
    assert response.status_code == 200
    data = response.json()
    assert "nodes" in data
    assert "links" in data
    assert len(data["nodes"]) == 20

def test_analyze_graph():
    # Ensure graph exists first
    client.post("/generate-graph?nodes=30&edges_per_node=2")
    response = client.get("/analyze")
    assert response.status_code == 200
    data = response.json()
    assert "metrics" in data
    assert "communities_detected" in data["metrics"]
    
    # Verify nodes have metrics now
    graph_response = client.get("/graph-data")
    nodes = graph_response.json()["nodes"]
    assert "community" in nodes[0]
    assert "degree_centrality" in nodes[0]
