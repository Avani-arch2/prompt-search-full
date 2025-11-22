from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import sqlite3
import os

DB_PATH = "prompts.db"

app = FastAPI(title="Prompt Search API")

origins = ["*"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_conn():
    if not os.path.exists(DB_PATH):
        raise FileNotFoundError("Database not found. Run db_init.py first.")
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

@app.get("/")
def root():
    return {"status": "ok", "message": "Prompt Search API"}

@app.get("/search")
def search(q: str = "", limit: int = 50, offset: int = 0):
    conn = get_conn()
    cur = conn.cursor()
    if q.strip() == "":
        cur.execute("SELECT id, prompt, tags, score FROM prompts ORDER BY score DESC LIMIT ? OFFSET ?", (limit, offset))
    else:
        q_like = f"%{q}%"
        cur.execute("SELECT id, prompt, tags, score FROM prompts WHERE prompt LIKE ? ORDER BY score DESC LIMIT ? OFFSET ?", (q_like, limit, offset))
    rows = cur.fetchall()
    conn.close()
    return {"count": len(rows), "results": [dict(row) for row in rows]}

@app.get("/niche/{category}")
def niche(category: str, limit: int = 50, offset: int = 0):
    conn = get_conn()
    cur = conn.cursor()
    cat_like = f"%{category}%"
    cur.execute("SELECT id, prompt, tags, score FROM prompts WHERE tags LIKE ? ORDER BY score DESC LIMIT ? OFFSET ?", (cat_like, limit, offset))
    rows = cur.fetchall()
    conn.close()
    return {"count": len(rows), "results": [dict(row) for row in rows]}

@app.post("/upvote/{prompt_id}")
def upvote(prompt_id: int):
    conn = get_conn()
    cur = conn.cursor()
    cur.execute("UPDATE prompts SET score = score + 1 WHERE id = ?", (prompt_id,))
    conn.commit()
    cur.execute("SELECT score FROM prompts WHERE id = ?", (prompt_id,))
    row = cur.fetchone()
    conn.close()
    if row:
        return {"id": prompt_id, "score": row[0]}
    else:
        raise HTTPException(status_code=404, detail="Prompt not found")

@app.get("/trending")
def trending(limit:int = 20):
    conn = get_conn()
    cur = conn.cursor()
    cur.execute("SELECT id, prompt, tags, score FROM prompts ORDER BY score DESC LIMIT ?", (limit,))
    rows = cur.fetchall()
    conn.close()
    return {"count": len(rows), "results": [dict(row) for row in rows]}
