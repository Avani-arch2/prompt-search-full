Backend setup:
1. python -m venv venv
2. source venv/bin/activate    # Windows: venv\Scripts\activate
3. pip install -r requirements.txt
4. python db_init.py
5. uvicorn app:app --reload --host 0.0.0.0 --port 8000
