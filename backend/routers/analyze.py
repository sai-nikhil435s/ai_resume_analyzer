from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from services.pdf_parser import extract_text_from_pdf
from services.ai_analyzer import analyze_resume
from database import get_connection
import json

router = APIRouter()

@router.post("/analyze")
async def analyze(
    resume: UploadFile = File(...),
    job_description: str = Form(...)
):
    # Validate file type
    if not resume.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
    
    # Read and parse PDF
    file_bytes = await resume.read()
    if len(file_bytes) > 5 * 1024 * 1024:  # 5MB limit
        raise HTTPException(status_code=400, detail="File too large. Max 5MB.")
    
    resume_text = extract_text_from_pdf(file_bytes)
    if not resume_text or len(resume_text) < 100:
        raise HTTPException(status_code=400, detail="Could not extract text from PDF. Ensure it's not a scanned image.")
    
    # Run AI analysis
    result = analyze_resume(resume_text, job_description)
    
    # Save to SQLite
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO analyses 
        (resume_filename, job_title, match_score, matched_skills, missing_skills, suggestions, summary)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        resume.filename,
        result.get("job_title", "Unknown"),
        result.get("match_score", 0),
        json.dumps(result.get("matched_skills", [])),
        json.dumps(result.get("missing_skills", [])),
        json.dumps(result.get("suggestions", [])),
        result.get("summary", "")
    ))
    conn.commit()
    analysis_id = cursor.lastrowid
    conn.close()
    
    result["id"] = analysis_id
    result["resume_filename"] = resume.filename
    return result
