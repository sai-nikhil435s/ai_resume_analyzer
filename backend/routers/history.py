from fastapi import APIRouter, HTTPException
from database import get_connection
import json

router = APIRouter()

@router.get("/history")
def get_history():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM analyses ORDER BY created_at DESC LIMIT 20")
    rows = cursor.fetchall()
    conn.close()
    
    result = []
    for row in rows:
        result.append({
            "id": row["id"],
            "resume_filename": row["resume_filename"],
            "job_title": row["job_title"],
            "match_score": row["match_score"],
            "summary": row["summary"],
            "matched_skills": json.loads(row["matched_skills"] or "[]"),
            "missing_skills": json.loads(row["missing_skills"] or "[]"),
            "created_at": row["created_at"]
        })
    return result

@router.delete("/history/{analysis_id}")
def delete_analysis(analysis_id: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM analyses WHERE id = ?", (analysis_id,))
    conn.commit()
    conn.close()
    return {"message": "Deleted successfully"}
