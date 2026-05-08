from fastapi import APIRouter
from db import get_connection
from security import hash_password

router = APIRouter()

@router.post("/registro")
def registrar(nombre: str, correo: str, contrasena: str):
    conn = get_connection()
    cur = conn.cursor()

    hashed = hash_password(contrasena)

    cur.execute("""
        INSERT INTO usuarios (nombre, correo, contrasena, rol)
        VALUES (%s, %s, %s, 'ciudadano')
    """, (nombre, correo, hashed))

    conn.commit()
    cur.close()
    conn.close()

    return {"mensaje": "Usuario registrado"}