import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Mock axios
vi.mock('axios', () => ({
    default: {
        post: vi.fn(() => Promise.resolve({ data: {} })),
        get: vi.fn((url) => {
            if (url.includes('/graph-data')) {
                return Promise.resolve({
                    data: {
                        nodes: [
                            { id: 1, name: 'User 1', community: 0 },
                            { id: 2, name: 'User 2', community: 0 }
                        ],
                        links: [{ source: 1, target: 2 }]
                    }
                });
            }
            if (url.includes('/analyze')) {
                return Promise.resolve({
                    data: {
                        metrics: {
                            nodes_analyzed: 2,
                            communities_detected: 1,
                            algorithm_used: 'louvain'
                        }
                    }
                });
            }
            return Promise.resolve({ data: {} });
        })
    }
}));

// Mock ForceGraph2D since it uses Canvas which isn't fully supported in jsdom
vi.mock('react-force-graph-2d', () => ({
    default: () => <div data-testid="force-graph">Graph Visualization</div>
}));

describe('App Component', () => {
    it('renders the main title', () => {
        render(<App />);
        expect(screen.getByText(/Social Network Analysis/i)).toBeInTheDocument();
    });

    it('renders the dataset controls', () => {
        render(<App />);
        expect(screen.getByText(/Data Source/i)).toBeInTheDocument();
        expect(screen.getByRole('combobox', { name: '' })).toBeInTheDocument(); // Select box
    });

    it('renders the analysis controls', () => {
        render(<App />);
        expect(screen.getByText(/Analysis/i)).toBeInTheDocument();
        expect(screen.getByText(/Run Analysis/i)).toBeInTheDocument();
    });

    it('shows graph visualization placeholder', () => {
        render(<App />);
        expect(screen.getByTestId('force-graph')).toBeInTheDocument();
    });
});
