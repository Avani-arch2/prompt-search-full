import sqlite3
import pandas as pd
import os

CSV = "prompts.csv"
DB = "prompts.db"

TAG_KEYWORDS = {
    "marketing": ["marketing", "copy", "headline", "ad", "ads", "campaign"],
    "coding": ["code", "program", "python", "javascript", "api", "function"],
    "business": ["pitch", "startup", "investor", "funding", "business"],
    "design": ["design", "ui", "ux", "mockup", "prototype"],
    "education": ["teach", "lesson", "explain", "tutor"],
    "productivity": ["productivity", "task", "todo", "plan"],
    "research": ["research", "analyze", "study", "paper"],
    "creative": ["story", "poem", "creative", "character", "plot"],
    "health": ["health", "fitness", "diet", "therapy"],
    "finance": ["finance", "budget", "money", "account"],
}

def detect_tags(text):
    text_l = text.lower()
    tags = set()
    for tag, kwlist in TAG_KEYWORDS.items():
        for kw in kwlist:
            if kw in text_l:
                tags.add(tag)
                break
    if not tags:
        tags.add("general")
    return ",".join(sorted(tags))

def create_db(csv_path=CSV, db_path=DB):
    if not os.path.exists(csv_path):
        print(f"CSV not found at {csv_path}. Place your prompts CSV as 'prompts.csv' in backend/")
        return
    df = pd.read_csv(csv_path)
    if 'prompt' not in df.columns:
        df.columns = [c if c else f"col{i}" for i,c in enumerate(df.columns)]
        df.rename(columns={df.columns[0]: "prompt"}, inplace=True)
    df = df[['prompt']].dropna().drop_duplicates().reset_index(drop=True)
    df['prompt'] = df['prompt'].astype(str)
    df['tags'] = df['prompt'].apply(detect_tags)
    df['score'] = 0
    conn = sqlite3.connect(db_path)
    df.to_sql('prompts', conn, if_exists='replace', index_label='id')
    try:
        cur = conn.cursor()
        cur.execute("CREATE INDEX IF NOT EXISTS idx_prompts_prompt ON prompts(prompt);")
        conn.commit()
    finally:
        conn.close()
    print(f"Created DB at {db_path} with {len(df)} prompts")

if __name__ == '__main__':
    create_db()
