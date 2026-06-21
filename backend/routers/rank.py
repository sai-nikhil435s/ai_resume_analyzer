from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import List
from services.pdf_parser import extract_text_from_pdf
from services.ai_analyzer import llm_score_and_explain
from services.skill_matcher import extract_skills, semantic_score, keyword_score
from database import get_connection
import json

router = APIRouter()

MAX_RESUMES = 8


@router.post("/rank")
async def rank_resumes(
    resumes: List[UploadFile] = File(...),
    job_description: str = Form(...),
):
    if not resumes:
        raise HTTPException(status_code=400, detail="Upload at least one resume.")
    if len(resumes) > MAX_RESUMES:
        raise HTTPException(status_code=400, detail=f"Max {MAX_RESUMES} resumes at a time.")

    jd_skills = set(extract_skills(job_description))
    results = []

    for resume in resumes:
        if not resume.filename.endswith(".pdf"):
            raise HTTPException(status_code=400, detail=f"{resume.filename} is not a PDF.")

        file_bytes = await resume.read()
        if len(file_bytes) > 5 * 1024 * 1024:
            raise HTTPException(status_code=400, detail=f"{resume.filename} exceeds 5MB.")

        resume_text = extract_text_from_pdf(file_bytes)
        if not resume_text or len(resume_text) < 80:
            raise HTTPException(
                status_code=400,
                detail=f"Could not extract text from {resume.filename}. Ensure it isn't a scanned image."
            )

        resume_skills = set(extract_skills(resume_text))

        sem = semantic_score(job_description, resume_text)
        kw = keyword_score(jd_skills, resume_skills)
        llm_data = llm_score_and_explain(resume_text, job_description)
        llm_s = float(llm_data.get("score", 50))

        hybrid = round(0.40 * sem + 0.20 * kw + 0.40 * llm_s, 1)

        results.append({
            "filename": resume.filename,
            "hybrid_score": hybrid,
            "semantic_score": sem,
            "keyword_score": kw,
            "llm_score": llm_s,
            "matched_skills": sorted(jd_skills & resume_skills),
            "missing_skills": sorted(jd_skills - resume_skills),
            "extra_skills": sorted(resume_skills - jd_skills),
            "strengths": llm_data.get("strengths", []),
            "gaps": llm_data.get("gaps", []),
            "recommendation": llm_data.get("recommendation", ""),
            "improvement_tips": llm_data.get("improvement_tips", []),
            "job_title": llm_data.get("job_title", "Unknown"),
        })

    results.sort(key=lambda r: r["hybrid_score"], reverse=True)
    for i, r in enumerate(results):
        r["rank"] = i + 1

    # Save each ranked result to history (reuse analyses table)
    conn = get_connection()
    cursor = conn.cursor()
    for r in results:
        cursor.execute("""
            INSERT INTO analyses
            (resume_filename, job_title, match_score, matched_skills, missing_skills, suggestions, summary)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            r["filename"],
            r["job_title"],
            int(r["hybrid_score"]),
            json.dumps(r["matched_skills"]),
            json.dumps(r["missing_skills"]),
            json.dumps(r["improvement_tips"]),
            r["recommendation"],
        ))
    conn.commit()
    conn.close()

    return {
        "jd_skills": sorted(jd_skills),
        "results": results,
    }
