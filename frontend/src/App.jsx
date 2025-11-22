import React, { useState, useEffect, useRef, useMemo } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import axios from 'axios';
import { Activity, Share2, Users, Zap, Info, RefreshCw, Play, Settings, Database } from 'lucide-react';

const API_URL = '/api'; // Proxy handles the rest

function App() {
    const [graphData, setGraphData] = useState({ nodes: [], links: [] });
    const [metrics, setMetrics] = useState(null);
    const [loading, setLoading] = useState(false);
    const [selectedNode, setSelectedNode] = useState(null);

    // Controls
    const [dataset, setDataset] = useState('random');
    const [algorithm, setAlgorithm] = useState('louvain');
    const [nodeCount, setNodeCount] = useState(100);

    const fgRef = useRef();

    // Initial load
    useEffect(() => {
        handleLoadData();
    }, []);

    const handleLoadData = async () => {
        setLoading(true);
        try {
            if (dataset === 'random') {
                await axios.post(`${API_URL}/generate-graph?nodes=${nodeCount}&edges_per_node=2`);
            } else {
                await axios.post(`${API_URL}/load-dataset?name=${dataset}`);
            }

            const res = await axios.get(`${API_URL}/graph-data`);
            setGraphData(res.data);
            setMetrics(null); // Reset metrics on new graph
            setSelectedNode(null);

            // Zoom to fit after a short delay to allow rendering
            setTimeout(() => {
                if (fgRef.current) fgRef.current.zoomToFit(400);
            }, 500);
        } catch (err) {
            console.error("Error loading data:", err);
            alert("Error loading data. See console.");
        } finally {
            setLoading(false);
        }
    };

    const analyzeGraph = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_URL}/analyze?algorithm=${algorithm}`);
            setMetrics(res.data.metrics);
            // Refresh graph data to get new node attributes (community, centrality)
            const graphRes = await axios.get(`${API_URL}/graph-data`);
            setGraphData(graphRes.data);
        } catch (err) {
            console.error("Error analyzing graph:", err);
            alert(err.response?.data?.detail || "Error analyzing graph");
        } finally {
            setLoading(false);
        }
    };

    const handleNodeClick = (node) => {
        setSelectedNode(node);
        if (fgRef.current) {
            fgRef.current.centerAt(node.x, node.y, 1000);
            fgRef.current.zoom(2.5, 2000);
        }
    };

    // Color generation for communities
    const communityColors = useMemo(() => {
        const colors = {};
        const palette = [
            '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
            '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#6366f1'
        ];
        if (graphData.nodes) {
            graphData.nodes.forEach(node => {
                if (node.community !== undefined && !colors[node.community]) {
                    colors[node.community] = palette[node.community % palette.length];
                }
            });
        }
        return colors;
    }, [graphData]);

    return (
        <div className="relative w-full h-screen bg-gray-900 text-white overflow-hidden">

            {/* Header */}
            <div className="absolute top-0 left-0 w-full z-10 p-4 flex justify-between items-center pointer-events-none">
                <div className="glass-panel px-6 py-3 pointer-events-auto flex items-center gap-3">
                    <Share2 className="text-blue-400" size={24} />
                    <div>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                            Social Network Analysis
                        </h1>
                        <p className="text-xs text-gray-400">Community Detection & Metrics</p>
                    </div>
                </div>
            </div>

            {/* Sidebar Controls */}
            <div className="absolute top-24 left-4 z-10 flex flex-col gap-4 w-72 pointer-events-none">

                {/* Data Controls */}
                <div className="glass-panel p-4 pointer-events-auto space-y-4">
                    <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                        <Database size={16} /> Data Source
                    </h2>

                    <div className="space-y-2">
                        <label className="text-xs text-gray-400">Dataset</label>
                        <select
                            value={dataset}
                            onChange={(e) => setDataset(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm focus:outline-none focus:border-blue-500"
                        >
                            <option value="random">Random (Barabasi-Albert)</option>
                            <option value="karate_club">Zachary's Karate Club</option>
                            <option value="les_miserables">Les Miserables</option>
                        </select>
                    </div>

                    {dataset === 'random' && (
                        <div className="space-y-2">
                            <label className="text-xs text-gray-400">Node Count: {nodeCount}</label>
                            <input
                                type="range"
                                min="20"
                                max="500"
                                value={nodeCount}
                                onChange={(e) => setNodeCount(parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                    )}

                    <button
                        onClick={handleLoadData}
                        disabled={loading}
                        className="w-full btn-secondary flex items-center justify-center gap-2"
                    >
                        <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
                        Load Data
                    </button>
                </div>

                {/* Analysis Controls */}
                <div className="glass-panel p-4 pointer-events-auto space-y-4">
                    <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                        <Settings size={16} /> Analysis
                    </h2>

                    <div className="space-y-2">
                        <label className="text-xs text-gray-400">Algorithm</label>
                        <select
                            value={algorithm}
                            onChange={(e) => setAlgorithm(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm focus:outline-none focus:border-blue-500"
                        >
                            <option value="louvain">Louvain (Modularity)</option>
                            <option value="girvan_newman">Girvan-Newman (Slow)</option>
                            <option value="label_propagation">Label Propagation</option>
                        </select>
                    </div>

                    <button
                        onClick={analyzeGraph}
                        disabled={loading}
                        className="w-full btn-primary flex items-center justify-center gap-2"
                    >
                        <Zap size={18} />
                        Run Analysis
                    </button>
                </div>

                {metrics && (
                    <div className="glass-panel p-4 pointer-events-auto space-y-3 animate-fade-in">
                        <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                            <Activity size={16} /> Network Metrics
                        </h2>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Nodes</span>
                                <span className="font-mono">{metrics.nodes_analyzed}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Communities</span>
                                <span className="font-mono text-green-400">{metrics.communities_detected}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Algorithm</span>
                                <span className="font-mono text-blue-400 text-xs">{metrics.algorithm_used}</span>
                            </div>
                        </div>
                    </div>
                )}

                <div className="glass-panel p-4 pointer-events-auto">
                    <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2">Legend</h2>
                    <div className="flex flex-wrap gap-2">
                        {Object.entries(communityColors).slice(0, 6).map(([id, color]) => (
                            <div key={id} className="flex items-center gap-1 text-xs">
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></span>
                                <span className="text-gray-400">Group {id}</span>
                            </div>
                        ))}
                        {Object.keys(communityColors).length > 6 && (
                            <span className="text-xs text-gray-500">+ more</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Node Details Overlay */}
            {selectedNode && (
                <div className="absolute top-24 right-4 z-10 w-80 pointer-events-none">
                    <div className="glass-panel p-5 pointer-events-auto animate-slide-in">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h2 className="text-lg font-bold text-white">{selectedNode.name || selectedNode.id}</h2>
                                <span className="text-xs px-2 py-1 rounded-full bg-gray-700 text-gray-300 border border-gray-600">
                                    {selectedNode.community !== undefined ? `Community ${selectedNode.community}` : 'Unanalyzed'}
                                </span>
                            </div>
                            <button onClick={() => setSelectedNode(null)} className="text-gray-400 hover:text-white">
                                &times;
                            </button>
                        </div>

                        <div className="space-y-3">
                            <div className="bg-gray-900/50 p-3 rounded-lg">
                                <p className="text-xs text-gray-500 mb-1">Influence Score</p>
                                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                                    <div
                                        className="bg-blue-500 h-full"
                                        style={{ width: `${(selectedNode.influence || 0) * 100}%` }}
                                    ></div>
                                </div>
                            </div>

                            {selectedNode.degree_centrality !== undefined && (
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="bg-gray-700/30 p-2 rounded">
                                        <p className="text-gray-500">Degree</p>
                                        <p className="font-mono text-blue-300">{selectedNode.degree_centrality.toFixed(3)}</p>
                                    </div>
                                    <div className="bg-gray-700/30 p-2 rounded">
                                        <p className="text-gray-500">Betweenness</p>
                                        <p className="font-mono text-purple-300">{selectedNode.betweenness_centrality.toFixed(3)}</p>
                                    </div>
                                    <div className="bg-gray-700/30 p-2 rounded">
                                        <p className="text-gray-500">Closeness</p>
                                        <p className="font-mono text-green-300">{selectedNode.closeness_centrality.toFixed(3)}</p>
                                    </div>
                                    <div className="bg-gray-700/30 p-2 rounded">
                                        <p className="text-gray-500">PageRank</p>
                                        <p className="font-mono text-orange-300">{selectedNode.pagerank.toFixed(3)}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Graph Area */}
            <div className="w-full h-full cursor-move">
                <ForceGraph2D
                    ref={fgRef}
                    graphData={graphData}
                    nodeLabel="name"
                    nodeColor={node => communityColors[node.community] || '#60a5fa'}
                    nodeRelSize={6}
                    linkColor={() => 'rgba(255,255,255,0.2)'}
                    backgroundColor="#111827"
                    onNodeClick={handleNodeClick}
                    nodeCanvasObject={(node, ctx, globalScale) => {
                        const label = node.name;
                        const fontSize = 12 / globalScale;
                        ctx.font = `${fontSize}px Sans-Serif`;
                        const textWidth = ctx.measureText(label).width;
                        const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2); // some padding

                        // Draw Node
                        const color = communityColors[node.community] || '#60a5fa';
                        // Dynamic size based on centrality (if available) or default
                        const baseSize = 4;
                        const centralityBonus = (node.degree_centrality || 0) * 20;
                        const size = baseSize + centralityBonus;

                        ctx.beginPath();
                        ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
                        ctx.fillStyle = color;
                        ctx.fill();

                        // Highlight selected
                        if (selectedNode && selectedNode.id === node.id) {
                            ctx.lineWidth = 2 / globalScale;
                            ctx.strokeStyle = '#fff';
                            ctx.stroke();

                            // Draw Label
                            ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
                            ctx.fillRect(node.x - bckgDimensions[0] / 2, node.y - bckgDimensions[1] / 2 - size - 4, bckgDimensions[0], bckgDimensions[1]);
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillStyle = '#fff';
                            ctx.fillText(label, node.x, node.y - size - 4);
                        }
                    }}
                />
            </div>
        </div>
    );
}

export default App;
