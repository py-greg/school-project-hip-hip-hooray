from fastapi import FastAPI

import db, file_management, account_management

app = FastAPI()

@app.on_event("startup")
def startup():
    db.init_db()

@app.get("/health")
def health():
    return {"ok": True}