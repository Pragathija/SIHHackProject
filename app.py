from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from passlib.context import CryptContext
from sqlalchemy import create_engine, MetaData, Table, Column, Integer, String
from sqlalchemy.sql import select
from fastapi.middleware.cors import CORSMiddleware
import os

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./telemedicine.db")

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
metadata = MetaData()

users = Table(
    "users", metadata,
    Column("id", Integer, primary_key=True),
    Column("name", String, nullable=False),
    Column("email", String, nullable=False, unique=True),
    Column("password", String, nullable=False)
)

metadata.create_all(engine)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
app = FastAPI(title="TeleMedicine Template API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class SignupIn(BaseModel):
    name: str
    email: EmailStr
    password: str

class LoginIn(BaseModel):
    email: EmailStr
    password: str

@app.post("/signup")
def signup(payload: SignupIn):
    conn = engine.connect()
    # check existing
    q = select([users]).where(users.c.email == payload.email)
    r = conn.execute(q).fetchone()
    if r:
        raise HTTPException(400, "Email already exists")
    hashed = pwd_context.hash(payload.password)
    ins = users.insert().values(name=payload.name, email=payload.email, password=hashed)
    res = conn.execute(ins)
    return {"id": res.inserted_primary_key[0], "email": payload.email}

@app.post("/login")
def login(payload: LoginIn):
    conn = engine.connect()
    q = select([users]).where(users.c.email == payload.email)
    r = conn.execute(q).fetchone()
    if not r:
        raise HTTPException(400, "Invalid credentials")
    if not pwd_context.verify(payload.password, r["password"]):
        raise HTTPException(400, "Invalid credentials")
    return {"id": r["id"], "email": r["email"], "name": r["name"]}

@app.get("/health")
def health():
    return {"status": "ok"}
