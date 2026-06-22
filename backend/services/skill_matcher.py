"""
Lightweight skill matching and similarity scoring.
Uses TF-IDF cosine similarity — no heavy ML libraries, works within 512MB RAM.
"""
import math
import re
from collections import Counter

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
    "html", "css", "tailwind", "ci/cd", "jenkins",
]


def extract_skills(text: str) -> list[str]:
    text_lower = text.lower()
    return sorted(set(skill for skill in COMMON_SKILLS if skill in text_lower))


def _tokenize(text: str) -> list[str]:
    """Lowercase words, strip punctuation."""
    return re.findall(r"[a-z0-9]+", text.lower())


def _tfidf_vector(tokens: list[str], vocab: set) -> dict[str, float]:
    """Simple TF-IDF: TF * log(1 + 1/df) where df=1 (single-doc corpus)."""
    counts = Counter(tokens)
    total = max(len(tokens), 1)
    return {word: (counts[word] / total) for word in counts if word in vocab}


def _cosine(a: dict, b: dict) -> float:
    shared = set(a) & set(b)
    if not shared:
        return 0.0
    dot = sum(a[k] * b[k] for k in shared)
    mag_a = math.sqrt(sum(v ** 2 for v in a.values()))
    mag_b = math.sqrt(sum(v ** 2 for v in b.values()))
    if mag_a == 0 or mag_b == 0:
        return 0.0
    return dot / (mag_a * mag_b)


def semantic_score(jd_text: str, resume_text: str) -> float:
    """TF-IDF cosine similarity — deterministic, no ML libs required."""
    jd_tokens = _tokenize(jd_text)
    res_tokens = _tokenize(resume_text)
    vocab = set(jd_tokens) | set(res_tokens)
    jd_vec = _tfidf_vector(jd_tokens, vocab)
    res_vec = _tfidf_vector(res_tokens, vocab)
    similarity = _cosine(jd_vec, res_vec)
    return round(similarity * 100, 1)


def keyword_score(jd_skills: set, resume_skills: set) -> float:
    if not jd_skills:
        return 50.0
    overlap = jd_skills & resume_skills
    return round((len(overlap) / len(jd_skills)) * 100, 1)
