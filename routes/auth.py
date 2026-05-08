from fastapi import APIRouter, HTTPException
from db import get_connection
from security import verify_password, create_token

router = APIRouter()

@router.post("/login")
def login(correo: str, contrasena: str):
    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        SELECT id, contrasena 
        FROM usuarios 
        WHERE correo = %s
    """, (correo,))

    user = cur.fetchone()

    cur.close()
    conn.close()

    if not user:
        raise HTTPException(status_code=401, detail="Usuario no existe")

    if not verify_password(contrasena, user[1]):
        raise HTTPException(status_code=401, detail="Contraseña incorrecta")

    token = create_token(user[0])

    return {
        "access_token": token,
        "token_type": "bearer"
    }