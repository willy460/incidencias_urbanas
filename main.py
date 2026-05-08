from fastapi import FastAPI
from routes import auth, usuarios, reportes
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

app = FastAPI()

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(auth.router)
app.include_router(usuarios.router)
app.include_router(reportes.router)

@app.get("/")
def home():
    return {"mensaje": "API funcionando"}