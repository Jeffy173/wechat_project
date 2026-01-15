from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional,List,Dict
import sqlite3
import hashlib
from fastapi.middleware.cors import CORSMiddleware 
from fastapi.staticfiles import StaticFiles
import os
from fastapi.responses import Response
import io
import base64
import base64
import uuid
import time
import threading

global_lock=threading.Lock()

# create api
app=FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        # "https://.......",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8080",
        "http://127.0.0.1:8080",
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        # "*",
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# password hashing
def password_hash(s:str)->str:
    return hashlib.sha256(s.encode()).hexdigest()



class Checker:
    def __init__(self):
        self.running=True
        self.T=60
    
    def check(self):
        with global_lock:
            pass

    def execute(self):
        pass
    
    def start(self):
        thread=threading.Thread(target=self.execute,daemon=True)
        thread.start()
    
    def stop(self):
        self.running=False

checker=Checker()
checker.start()

@app.get("/api/")
def home():
    return {"message":"the home"}



# ìo‘BÎÄ¼þ·þ„Õ
app.mount("/", StaticFiles(directory="./frontend", html=True), name="frontend")

