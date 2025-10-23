import sqlite3
from datetime import datetime
import json

class Database:
    def __init__(self, db_path: str):
        self.db_path = db_path
        self.init_db()
    
    def init_db(self):
        """Initialize SQLite database."""
        conn = sqlite3.connect(self.db_path)
        c = conn.cursor()
        c.execute('''
            CREATE TABLE IF NOT EXISTS violations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp TEXT,
                violation_type TEXT,
                vehicle_id TEXT,
                image_url TEXT,
                details TEXT
            )
        ''')
        conn.commit()
        conn.close()
    
    async def log_violation(self, violation_type: str, vehicle_id: str, image_url: str, details: dict):
        """Log violation to SQLite."""
        conn = sqlite3.connect(self.db_path)
        c = conn.cursor()
        c.execute(
            "INSERT INTO violations (timestamp, violation_type, vehicle_id, image_url, details) VALUES (?, ?, ?, ?, ?)",
            (
                datetime.now().isoformat(),
                violation_type,
                vehicle_id,
                image_url,
                json.dumps(details)
            )
        )
        conn.commit()
        conn.close()