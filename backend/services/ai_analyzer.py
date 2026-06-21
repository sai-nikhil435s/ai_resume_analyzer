import os
import json
from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser
from dotenv import load_dotenv

load_dotenv()

llm = ChatGroq(
    groq_api_key=os.getenv("GROQ_API_KEY"),
    model_name="llama-3.3-70b-versatile",
    temperature=0,
)

# ── Single resume, full report (used by /api/analyze) ──────────────────────
ANALYSIS_PROMPT = PromptTemplate(
    input_variables=["resume_text", "job_description"],
    template="""
You are an expert HR analyst and career coach. Analyze the resume against the job description and return ONLY a valid JSON object.

RESUME:
{resume_text}

JOB DESCRIPTION:
{job_description}

Return ONLY this JSON (no extra text, no markdown):
{{
  "match_score": <integer 0-100>,
  "job_title": "<extracted job title from JD>",
  "summary": "<2-3 sentence overall assessment, direct and specific>",
  "matched_skills": ["skill1", "skill2"],
  "missing_skills": ["skill1", "skill2"],
  "strengths": ["strength1", "strength2", "strength3"],
  "gaps": ["gap1", "gap2"],
  "suggestions": [
    {{
      "original": "<original bullet from resume>",
      "improved": "<improved version tailored to JD, same length, more specific and quantified>"
    }}
  ],
  "recommendation": "<one of: Strong Match, Good Match, Partial Match, Weak Match>"
}}

Be honest and specific in match_score — do not inflate it. Base it on real overlap between resume content and job requirements.
"""
)

def analyze_resume(resume_text: str, job_description: str) -> dict:
    chain = ANALYSIS_PROMPT | llm | StrOutputParser()
    raw_output = chain.invoke({
        "resume_text": resume_text,
        "job_description": job_description
    })
    return _parse_json(raw_output)


# ── Lightweight LLM judgement, used inside the ranking pipeline ────────────
RANK_PROMPT = PromptTemplate(
    input_variables=["resume_text", "job_description"],
    template="""You are a senior technical recruiter. Evaluate this resume against the job description.

JOB DESCRIPTION:
{job_description}

RESUME:
{resume_text}

Respond ONLY with valid JSON in this exact format:
{{
  "score": <integer 0-100>,
  "job_title": "<extracted job title from JD>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "gaps": ["<gap 1>", "<gap 2>"],
  "recommendation": "<one sentence recommendation>",
  "improvement_tips": ["<tip 1>", "<tip 2>", "<tip 3>"]
}}"""
)

def llm_score_and_explain(resume_text: str, job_description: str) -> dict:
    chain = RANK_PROMPT | llm | StrOutputParser()
    raw_output = chain.invoke({
        "resume_text": resume_text[:3000],
        "job_description": job_description[:2000],
    })
    try:
        return _parse_json(raw_output)
    except Exception:
        return {
            "score": 50,
            "job_title": "Unknown",
            "strengths": [],
            "gaps": [],
            "recommendation": "Could not generate a detailed recommendation.",
            "improvement_tips": [],
        }


def _parse_json(raw_output: str) -> dict:
    raw_output = raw_output.strip()
    if raw_output.startswith("```"):
        raw_output = raw_output.split("```")[1]
        if raw_output.startswith("json"):
            raw_output = raw_output[4:]
    return json.loads(raw_output)
