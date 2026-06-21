from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import analyze, history, rank
from database import init_db

app = FastAPI(title="AI Resume Analyzer API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Replace with your Vercel URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    init_db()

app.include_router(analyze.router, prefix="/api", tags=["analyze"])
app.include_router(history.router, prefix="/api", tags=["history"])
app.include_router(rank.router, prefix="/api", tags=["rank"])

@app.get("/")
def root():
    return {"status": "AI Resume Analyzer API is running"}
