import json
from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os

# Determine the absolute path to the shared directory
# This is robust enough to work regardless of where the script is run from
script_dir = os.path.dirname(os.path.realpath(__file__))
shared_dir = os.path.abspath(os.path.join(script_dir, '..', 'shared'))
mock_graph_path = os.path.join(shared_dir, 'mock_graph_output.json')

app = FastAPI()

# Configure CORS
origins = [
    "http://localhost:5173",  # Default Vite dev server port
    "http://localhost:3000",  # Common alternative
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    repo_url: str

@app.get("/")
def read_root():
    return {"message": "Backend is running"}

@app.post("/api/analyze")
async def analyze_repo(payload: AnalyzeRequest = Body(...)):
    """
    Accepts a repository URL, simulates AI processing, and returns a mock graph.
    For this MVP, it ignores the input and returns a static JSON file.
    """
    try:
        with open(mock_graph_path, 'r') as f:
            graph_data = json.load(f)
        return graph_data
    except FileNotFoundError:
        return {"error": "Mock graph data not found."}, 500
    except Exception as e:
        return {"error": str(e)}, 500

