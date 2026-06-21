"""Keyword-based skill extraction and semantic similarity scoring.
Uses sentence-transformers (free, local, no API calls) for embeddings."""

import numpy as np
from sentence_transformers import SentenceTransformer

_embedder = None

def get_embedder():
    global _embedder
    if _embedder is None:
        _embedder = SentenceTransformer("all-MiniLM-L6-v2")
    return _embedder


COMMON_SKILLS = [
    "python", "java", "javascript", "typescript", "c++", "c#", "sql", "r",
    "react", "next.js", "node", "django", "flask", "fastapi", "spring", "angular", "vue",
    "machine learning", "deep learning", "nlp", "computer vision", "llm",
    "tensorflow", "pytorch", "keras", "scikit-learn", "pandas", "numpy",
    "langchain", "openai", "huggingface", "rag", "vector database", "faiss", "chromadb",
    "aws", "azure", "gcp", "docker", "kubernetes", "git", "linux",
    "mongodb", "postgresql", "mysql", "redis", "elasticsearch", "sqlite",
    "streamlit", "powerbi", "tableau", "excel",
    "agile", "scrum", "rest api", "graphql", "microservices",
    "html", "css", "tailwind", "rest", "ci/cd", "jenkins",
]


def extract_skills(text: str) -> list[str]:
    text_lower = text.lower()
    found = [skill for skill in COMMON_SKILLS if skill in text_lower]
    return sorted(set(found))


def semantic_score(jd_text: str, resume_text: str) -> float:
    """Cosine similarity between JD and resume embeddings, scaled 0-100."""
    embedder = get_embedder()
    embeddings = embedder.encode([jd_text, resume_text], convert_to_numpy=True)
    a, b = embeddings[0], embeddings[1]
    cosine_sim = float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))
    cosine_sim = max(0.0, min(1.0, cosine_sim))
    return round(cosine_sim * 100, 1)


def keyword_score(jd_skills: set, resume_skills: set) -> float:
    if not jd_skills:
        return 50.0
    overlap = jd_skills & resume_skills
    return round((len(overlap) / len(jd_skills)) * 100, 1)
