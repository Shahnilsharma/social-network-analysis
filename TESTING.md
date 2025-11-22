# Testing Guide

I have set up a comprehensive testing suite for both the backend and frontend.

## 1. Backend Tests (Python/pytest)
Tests cover the API endpoints for graph generation, data retrieval, and analysis.

**Location:** `backend/test_main.py`

**How to Run:**
```bash
cd backend
pip install pytest httpx
pytest
```

## 2. Frontend Tests (React/Vitest)
Tests cover the UI components, rendering, and basic interaction flow. I've mocked the heavy graph visualization library and API calls to ensure fast, reliable unit tests.

**Location:** `frontend/src/App.test.jsx`

**How to Run:**
1. Install testing dependencies (if not already installed):
   ```bash
   cd frontend
   npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
   ```
2. Run the tests:
   ```bash
   npm test
   ```

## What is Tested?
- **Backend**:
  - Root endpoint availability.
  - Graph generation (random & datasets).
  - Analysis algorithms (Louvain, etc.).
  - Data structure integrity.
- **Frontend**:
  - Component rendering (Header, Sidebar, Controls).
  - API integration (mocked).
  - Graph component mounting.
