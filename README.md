# Repo Visualizer Demo

This project is a full-stack application that generates an interactive 3D visualization of a software repository's structure. The user provides a repository URL, and the application renders a dynamic graph of its components, technologies, and inferred architecture.

This demo is built as a single-day MVP and uses mock data to simulate the AI-powered analysis pipeline.

## ✨ Features

-   **Interactive 3D Graph**: Visualizes the repository as a structured, hierarchical 3D graph using **React Three Fiber**.
-   **Component Cards**: Nodes are represented as clean, card-like objects.
-   **Dynamic Details Panel**: Click on any node (card) to open a panel with more details about that component.
-   **Modern UI/UX**: A sleek, dark-themed interface with smooth animations powered by **Framer Motion**.
-   **FastAPI Backend**: A simple Python backend serves the mock graph data.

## 🛠️ Tech Stack

### Frontend

-   **Framework**: React (with Vite)
-   **3D Rendering**: `@react-three/fiber`, `@react-three/drei`
-   **Animation**: `framer-motion`
-   **State Management**: Zustand
-   **Data Fetching**: `@tanstack/react-query`
-   **Styling**: Tailwind CSS

### Backend

-   **Framework**: FastAPI
-   **Virtual Environment**: venv

### Shared

-   Mock JSON data is used to simulate the repository structure and AI analysis output.

## 🚀 How to Run

### 1. Prerequisites

-   Node.js (v18 or later)
-   Python 3.7+

### 2. Backend Setup

```bash
# Navigate to the backend directory
cd backend

# Create a virtual environment
python3 -m venv venv

# Activate the virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the backend server
uvicorn main:app --host 0.0.0.0 --port 8000
```
The backend will be running at `http://localhost:8000`.

### 3. Frontend Setup

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```
The frontend will open at `http://localhost:5173` (or another available port).

### 4. Usage

1.  Open the frontend URL in your browser.
2.  Click the "Analyze" button (the URL input is a mock for this demo).
3.  Interact with the 3D graph:
    -   **Rotate/Pan/Zoom**: Use your mouse.
    -   **View Details**: Click on a card to open the details panel on the right.
    -   **Close Panel**: Click the 'X' button or click on the empty space in the 3D scene.
