from fastapi import APIRouter, Depends, UploadFile, File
from db import get_connection
from dependencies import get_current_user
import shutil
from fastapi import Form

router = APIRouter()

# =========================
# CREAR REPORTE
# =========================
@router.post("/reportes")
def crear_reporte(
    descripcion: str = Form(...),
    latitud: float = Form(...),
    longitud: float = Form(...),
    file: UploadFile = File(None),
    user = Depends(get_current_user)
):
    ruta_imagen = None

    # Guardar imagen
    if file:
        ruta_imagen = f"uploads/{file.filename}"

        with open(ruta_imagen, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO reportes (
            descripcion,
            latitud,
            longitud,
            imagen,
            usuario_id,
            estado_id
        )
        VALUES (%s, %s, %s, %s, %s, 1)
    """, (
        descripcion,
        latitud,
        longitud,
        ruta_imagen,
        user["id"]
    ))

    conn.commit()

    cur.close()
    conn.close()

    return {"mensaje": "Reporte creado"}


# =========================
# OBTENER REPORTES
# =========================
@router.get("/reportes")
def obtener_reportes(user = Depends(get_current_user)):
    conn = get_connection()
    cur = conn.cursor()

    # 🔥 ADMIN VE TODOS
    if user["rol"] == "administrador":

        cur.execute("""
            SELECT * FROM reportes
        """)

    # 👤 CIUDADANO VE SOLO LOS SUYOS
    else:

        cur.execute("""
            SELECT * FROM reportes
            WHERE usuario_id = %s
        """, (user["id"],))

    data = cur.fetchall()

    cur.close()
    conn.close()

    return {"reportes": data}


# =========================
# OBTENER REPORTE POR ID
# =========================
@router.get("/reportes/{id}")
def obtener_reporte(
    id: int,
    user = Depends(get_current_user)
):
    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        SELECT * FROM reportes
        WHERE id = %s
    """, (id,))

    reporte = cur.fetchone()

    cur.close()
    conn.close()

    if not reporte:
        return {"error": "Reporte no encontrado"}

    return {"reporte": reporte}


# =========================
# ACTUALIZAR ESTADO
# =========================
@router.put("/reportes/{id}")
def actualizar_estado(
    id: int,
    estado_id: int,
    user = Depends(get_current_user)
):

    # 🔥 SOLO ADMIN
    if user["rol"] != "administrador":
        return {"error": "Acceso denegado"}

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        UPDATE reportes
        SET estado_id = %s
        WHERE id = %s
    """, (estado_id, id))

    conn.commit()

    cur.close()
    conn.close()

    return {"mensaje": "Estado actualizado"}

@router.delete("/reportes/{id}")
def eliminar_reporte(
    id: int,
    user = Depends(get_current_user)
):

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "SELECT * FROM reportes WHERE id = %s",
        (id,)
    )

    reporte = cur.fetchone()

    if not reporte:
        cur.close()
        conn.close()

        return {
            "error": "Reporte no encontrado"
        }

    cur.execute(
        "DELETE FROM reportes WHERE id = %s",
        (id,)
    )

    conn.commit()

    cur.close()
    conn.close()

    return {
        "mensaje": "Reporte eliminado"
    }