from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
from security import SECRET_KEY, ALGORITHM
from db import get_connection

security = HTTPBearer()

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials

        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])

        user_id = payload.get("sub")

        if user_id is None:
            raise HTTPException(status_code=401, detail="Token inválido")

        conn = get_connection()
        cur = conn.cursor()

        cur.execute("""
            SELECT id, rol
            FROM usuarios
            WHERE id = %s
        """, (user_id,))

        user = cur.fetchone()

        cur.close()
        conn.close()

        if not user:
            raise HTTPException(status_code=401, detail="Usuario no encontrado")

        return {
            "id": user[0],
            "rol": user[1]
        }

    except JWTError:
        raise HTTPException(status_code=401, detail="Token inválido")