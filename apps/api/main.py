from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Sentinel API")

@app.on_event("startup")
async def startup_event():
    print("✅ FASTAPI STARTUP EVENT FIRED")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    website: str

@app.get("/")
def root():
    return {
        "status": "ok",
        "message": "Sentinel API is running"
    }

@app.post("/analyze")
def analyze(request: AnalyzeRequest):
    return {
        "success": True,
        "website": request.website,
        "company": "Dummy Company",
        "message": "Analysis complete"
    }