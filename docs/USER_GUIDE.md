# User Guide

Welcome to the Social Network Analysis & Community Detection Platform! This guide will help you understand and use all the features of the application.

## Table of Contents

- [Getting Started](#getting-started)
- [Interface Overview](#interface-overview)
- [Loading Data](#loading-data)
- [Running Analysis](#running-analysis)
- [Exploring the Graph](#exploring-the-graph)
- [Understanding Metrics](#understanding-metrics)
- [Advanced Features](#advanced-features)
- [Tips and Best Practices](#tips-and-best-practices)

---

## Getting Started

### Accessing the Application

1. Ensure both backend and frontend servers are running
2. Open your web browser
3. Navigate to: **http://localhost:5173**

You should see the main interface with:
- Header with application title
- Left sidebar with controls
- Large graph visualization area
- Right panel for node details (when a node is selected)

---

## Interface Overview

### Main Components

#### 1. Header
- **Application Title:** "Social Network Analysis"
- **Subtitle:** "Community Detection & Metrics"

#### 2. Left Sidebar

**Data Source Panel:**
- Dataset dropdown (Random, Karate Club, Les Misérables)
- Node count slider (for random graphs)
- "Load Data" button

**Analysis Panel:**
- Algorithm dropdown (Louvain, Girvan-Newman, Label Propagation)
- "Run Analysis" button

**Network Metrics Panel:**
- Displays after analysis
- Shows number of nodes and communities detected

**Legend Panel:**
- Shows community colors
- Updates after analysis

#### 3. Graph Visualization Area
- Interactive force-directed graph
- Zoom with mouse wheel
- Pan by clicking and dragging
- Click nodes to select them

#### 4. Node Details Panel (Right)
- Appears when a node is clicked
- Shows:
  - Node name
  - Community membership
  - Influence score
  - Centrality metrics

---

## Loading Data

### Option 1: Random Graph Generation

1. Select **"Random (Barabási-Albert)"** from the Dataset dropdown
2. Adjust the **Node Count** slider (20-500 nodes)
3. Click **"Load Data"**

**What happens:**
- A scale-free network is generated
- Nodes are positioned using force-directed layout
- Graph automatically zooms to fit

**Use case:** Testing algorithms, exploring different network sizes

### Option 2: Zachary's Karate Club

1. Select **"Zachary's Karate Club"** from the Dataset dropdown
2. Click **"Load Data"**

**About this dataset:**
- 34 nodes representing karate club members
- 78 edges representing friendships
- Famous dataset showing club split into two groups
- Ideal for demonstrating community detection

**Use case:** Educational purposes, algorithm validation

### Option 3: Les Misérables

1. Select **"Les Misérables"** from the Dataset dropdown
2. Click **"Load Data"**

**About this dataset:**
- 77 nodes representing characters
- Edges represent co-appearances in chapters
- Multiple communities based on character relationships
- More complex than Karate Club

**Use case:** Literary analysis, complex community structures

---

## Running Analysis

### Choosing an Algorithm

#### Louvain Method (Recommended)
- **Best for:** General purpose, most networks
- **Speed:** Fast (even for large networks)
- **Approach:** Optimizes modularity
- **Communities:** Hierarchical, well-defined

**When to use:**
- Default choice for most analyses
- Large networks (>1000 nodes)
- When you need reliable results quickly

#### Girvan-Newman Algorithm
- **Best for:** Small networks, educational purposes
- **Speed:** Slow (limited to <200 nodes in this app)
- **Approach:** Removes edges with high betweenness
- **Communities:** Hierarchical, divisive

**When to use:**
- Small networks (<100 nodes)
- Understanding algorithm mechanics
- When edge importance matters

**Warning:** Will show error for networks >200 nodes

#### Label Propagation
- **Best for:** Very large networks, quick approximations
- **Speed:** Very fast
- **Approach:** Nodes adopt majority label of neighbors
- **Communities:** May vary between runs

**When to use:**
- Extremely large networks
- When speed is critical
- Exploratory analysis

### Running the Analysis

1. Load a dataset first
2. Select an algorithm from the dropdown
3. Click **"Run Analysis"**

**What happens:**
- Algorithm processes the graph
- Communities are detected
- Centrality metrics are calculated
- Nodes are colored by community
- Metrics panel updates

**Processing time:**
- Louvain: <1 second for most networks
- Girvan-Newman: 1-10 seconds (small networks only)
- Label Propagation: <1 second

---

## Exploring the Graph

### Navigation Controls

#### Zoom
- **Mouse Wheel:** Scroll up to zoom in, down to zoom out
- **Trackpad:** Pinch gesture

#### Pan
- **Click and Drag:** Move the graph around
- **Reset View:** Reload the page or re-load data

#### Node Selection
- **Click a Node:** View detailed information
- **Click Background:** Deselect node

### Visual Elements

#### Node Size
- **Before Analysis:** Uniform size
- **After Analysis:** Size based on degree centrality
- Larger nodes = more connections

#### Node Color
- **Before Analysis:** Default blue
- **After Analysis:** Color indicates community
- Same color = same community

#### Edges (Links)
- Semi-transparent white lines
- Represent relationships between nodes
- Thickness is uniform

#### Labels
- Appear when node is selected
- Show node name
- Positioned above the node

---

## Understanding Metrics

### Node-Level Metrics

When you click a node, you'll see these metrics:

#### Influence Score
- **Range:** 0.0 to 1.0
- **Meaning:** Random value for demonstration
- **Display:** Progress bar

#### Degree Centrality
- **Range:** 0.0 to 1.0
- **Meaning:** Proportion of nodes this node is connected to
- **High value:** Well-connected, central node
- **Low value:** Peripheral node

**Example:**
- 0.5 = Connected to half of all nodes
- 0.1 = Connected to 10% of nodes

#### Betweenness Centrality
- **Range:** 0.0 to 1.0
- **Meaning:** How often this node lies on shortest paths
- **High value:** Bridge between communities
- **Low value:** Not on many shortest paths

**Example:**
- High betweenness = Information broker
- Low betweenness = Within tight-knit group

#### Closeness Centrality
- **Range:** 0.0 to 1.0
- **Meaning:** How close this node is to all others
- **High value:** Can reach others quickly
- **Low value:** Far from most nodes

**Example:**
- High closeness = Central position
- Low closeness = Peripheral position

#### PageRank
- **Range:** 0.0 to 1.0
- **Meaning:** Importance based on connections
- **High value:** Connected to important nodes
- **Low value:** Less influential connections

**Example:**
- High PageRank = Influential
- Low PageRank = Less influential

#### Clustering Coefficient
- **Range:** 0.0 to 1.0
- **Meaning:** How clustered this node's neighbors are
- **High value:** Neighbors are well-connected
- **Low value:** Neighbors are not connected

**Example:**
- 1.0 = All neighbors are connected (clique)
- 0.0 = No neighbors are connected

### Network-Level Metrics

Displayed in the "Network Metrics" panel:

#### Nodes Analyzed
- Total number of nodes in the graph

#### Communities Detected
- Number of distinct communities found
- Varies by algorithm and network structure

#### Algorithm Used
- Which algorithm was used for analysis

---

## Advanced Features

### Comparing Algorithms

To compare different algorithms on the same network:

1. Load a dataset
2. Run analysis with Algorithm A
3. Take note of communities detected
4. Run analysis with Algorithm B
5. Compare results

**Note:** The graph will update with new communities each time

### Analyzing Different Datasets

To understand how network structure affects communities:

1. Load Karate Club → Run Louvain
2. Note: Usually detects 2-4 communities
3. Load Les Misérables → Run Louvain
4. Note: Usually detects 6-10 communities

### Finding Influential Nodes

1. Load a dataset and run analysis
2. Look for nodes with:
   - Large size (high degree centrality)
   - High betweenness (bridges)
   - High PageRank (influential)
3. Click these nodes to see detailed metrics

### Identifying Community Bridges

Nodes that connect different communities:

1. Run analysis to color communities
2. Look for nodes at the boundary between colors
3. Click these nodes
4. Check betweenness centrality (should be high)

---

## Tips and Best Practices

### Performance Tips

1. **Start Small:** Begin with Karate Club to understand features
2. **Random Graphs:** Keep under 200 nodes for smooth interaction
3. **Avoid Girvan-Newman:** For networks >100 nodes
4. **Refresh if Slow:** Reload page if graph becomes unresponsive

### Analysis Tips

1. **Run Multiple Algorithms:** Compare results for validation
2. **Look for Patterns:** Consistent communities across algorithms are more reliable
3. **Check Metrics:** High modularity = well-defined communities
4. **Interpret Context:** Consider what edges represent in your network

### Visualization Tips

1. **Zoom for Detail:** Zoom in to see node labels clearly
2. **Pan to Explore:** Move around to see different parts of large networks
3. **Select Nodes:** Click nodes to understand their role
4. **Watch Colors:** Community colors help identify structure

### Common Workflows

#### Educational Use
1. Load Karate Club
2. Run all three algorithms
3. Compare community assignments
4. Discuss differences

#### Research Use
1. Load your dataset (or use random graph as proxy)
2. Run Louvain for reliable communities
3. Identify key nodes (high centrality)
4. Analyze community structure

#### Demonstration Use
1. Load Les Misérables
2. Run Louvain
3. Show community colors
4. Click central characters to show metrics

---

## Keyboard Shortcuts

Currently, the application uses mouse/trackpad controls only. Keyboard shortcuts may be added in future versions.

---

## Troubleshooting

### Graph Not Displaying
- **Solution:** Ensure backend is running on port 8000
- **Check:** Browser console for errors (F12)

### Analysis Button Not Working
- **Solution:** Load data first before analyzing
- **Check:** Network Metrics panel should appear after analysis

### Nodes Too Small
- **Solution:** Zoom in using mouse wheel
- **Note:** Node size increases after analysis

### Can't See Node Labels
- **Solution:** Click the node to select it
- **Note:** Labels only appear for selected nodes

### Communities Look Random
- **Solution:** Try different algorithm
- **Note:** Label Propagation can vary between runs

---

## Next Steps

Now that you understand the basics:

1. **Experiment:** Try different datasets and algorithms
2. **Learn More:** Read about [graph algorithms](ALGORITHMS.md)
3. **Explore API:** See [API Documentation](API.md) for programmatic access
4. **Contribute:** Check [Contributing Guide](CONTRIBUTING.md) to add features

---

## Glossary

- **Node:** A vertex in the graph (person, entity)
- **Edge:** A connection between nodes (relationship)
- **Community:** A group of densely connected nodes
- **Centrality:** Measure of node importance
- **Modularity:** Quality of community division
- **Force-Directed:** Layout algorithm that simulates physics

---

**Happy analyzing! 📊**

For questions or issues, see [Support](../README.md#-support)
