from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
import networkx as nx
import community.community_louvain as community_louvain
from networkx.algorithms import community
import random

app = FastAPI(title="SNA & Community Detection API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for the graph
G = None

@app.get("/")
def read_root():
    return {"message": "SNA API is running"}

@app.post("/generate-graph")
def generate_graph(nodes: int = 100, edges_per_node: int = 2):
    global G
    # Generate a random Barabasi-Albert graph (scale-free network)
    G = nx.barabasi_albert_graph(nodes, edges_per_node)
    
    # Add some random attributes
    for node in G.nodes():
        G.nodes[node]['name'] = f"User {node}"
        G.nodes[node]['influence'] = random.random()
    
    return {"message": f"Graph generated with {nodes} nodes and {len(G.edges())} edges"}

@app.post("/load-dataset")
def load_dataset(name: str = Query(..., description="Name of the dataset (e.g., 'karate_club', 'les_miserables')")):
    global G
    if name == "karate_club":
        G = nx.karate_club_graph()
        # Normalize names
        for node in G.nodes():
            G.nodes[node]['name'] = f"Member {node}"
            G.nodes[node]['influence'] = random.random()
    elif name == "les_miserables":
        G = nx.les_miserables_graph()
        for node in G.nodes():
            # Les Mis graph usually has 'label' or id as name
            if 'label' not in G.nodes[node]:
                G.nodes[node]['name'] = str(node)
            G.nodes[node]['influence'] = random.random()
    else:
        raise HTTPException(status_code=404, detail="Dataset not found")
        
    return {"message": f"Loaded {name} dataset with {len(G.nodes())} nodes and {len(G.edges())} edges"}

@app.get("/graph-data")
def get_graph_data():
    global G
    if not G:
        raise HTTPException(status_code=404, detail="Graph not found. Generate one first.")
    
    # Convert to JSON-serializable format
    data = nx.node_link_data(G)
    return data

@app.get("/analyze")
def analyze_graph(algorithm: str = "louvain"):
    global G
    if not G:
        raise HTTPException(status_code=404, detail="Graph not found")
    
    # 1. Community Detection
    if algorithm == "louvain":
        partition = community_louvain.best_partition(G)
    elif algorithm == "girvan_newman":
        # Warning: Slow for large graphs
        if len(G.nodes) > 200:
            # Fallback or error for safety in this demo
            raise HTTPException(status_code=400, detail="Girvan-Newman is too slow for graphs > 200 nodes. Try Louvain.")
        communities_generator = community.girvan_newman(G)
        top_level_communities = next(communities_generator)
        partition = {}
        for idx, comm in enumerate(top_level_communities):
            for node in comm:
                partition[node] = idx
    elif algorithm == "label_propagation":
        communities = community.label_propagation_communities(G)
        partition = {}
        for idx, comm in enumerate(communities):
            for node in comm:
                partition[node] = idx
    else:
        raise HTTPException(status_code=400, detail="Unknown algorithm")
    
    # 2. Centrality Measures
    degree_centrality = nx.degree_centrality(G)
    betweenness_centrality = nx.betweenness_centrality(G)
    closeness_centrality = nx.closeness_centrality(G)
    
    try:
        pagerank = nx.pagerank(G)
    except:
        # Handle cases where graph might not converge or is empty
        pagerank = {n: 0 for n in G.nodes()}
    
    # 3. Clustering Coefficient
    clustering = nx.clustering(G)
    
    # Update graph nodes with these metrics
    for node in G.nodes():
        G.nodes[node]['community'] = partition.get(node, 0)
        G.nodes[node]['degree_centrality'] = degree_centrality[node]
        G.nodes[node]['betweenness_centrality'] = betweenness_centrality[node]
        G.nodes[node]['closeness_centrality'] = closeness_centrality[node]
        G.nodes[node]['pagerank'] = pagerank[node]
        G.nodes[node]['clustering'] = clustering[node]
        
    return {
        "message": "Analysis complete",
        "metrics": {
            "nodes_analyzed": len(G.nodes),
            "communities_detected": len(set(partition.values())),
            "algorithm_used": algorithm
        }
    }
