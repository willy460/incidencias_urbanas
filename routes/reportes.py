from fastapi import APIRouter, Depends, UploadFile, File, Form
from dependencies import get_current_user
from db import get_connection

import os
import shutil
from datetime import datetime

router = APIRouter()

UPLOAD_FOLDER = "uploads"

# =========================
# CREAR REPORTE
# =========================

@router.post("/reportes")
def crear_reporte(

    descripcion: str = Form(...),

    categoria_id: int = Form(...),

    latitud: float = Form(...),

    longitud: float = Form(...),

    file: UploadFile = File(None),

    user = Depends(get_current_user)

):

    conn = get_connection()

    cur = conn.cursor()

    ruta_imagen = None

    # GUARDAR IMAGEN
    if file:

        nombre_archivo = f"{datetime.now().timestamp()}-{file.filename}"

        ruta_imagen = f"uploads/{nombre_archivo}"

        with open(ruta_imagen, "wb") as buffer:

            shutil.copyfileobj(file.file, buffer)

    # INSERTAR REPORTE
    cur.execute("""

        INSERT INTO reportes (

            descripcion,
            fecha,
            latitud,
            longitud,
            imagen,
            usuario_id,
            categoria_id,
            estado_id

        )

        VALUES (%s, NOW(), %s, %s, %s, %s, %s, 1)

    """, (

        descripcion,
        latitud,
        longitud,
        ruta_imagen,
        user["id"],
        categoria_id

    ))

    conn.commit()

    cur.close()

    conn.close()

    return {
        "mensaje": "Reporte creado correctamente"
    }

# =========================
# OBTENER REPORTES
# =========================

@router.get("/reportes")
def obtener_reportes(

    user = Depends(get_current_user)

):

    conn = get_connection()

    cur = conn.cursor()

    # SOLO REPORTES NO FINALIZADOS
    cur.execute("""

        SELECT

            r.id,
            r.descripcion,
            r.fecha,
            r.latitud,
            r.longitud,
            r.imagen,
            c.nombre AS categoria,
            r.estado_id

        FROM reportes r

        JOIN categorias c
        ON r.categoria_id = c.id

        WHERE r.estado_id != 3

        ORDER BY r.fecha DESC

    """)

    reportes = cur.fetchall()

    cur.close()

    conn.close()

    return {
        "reportes": reportes
    }

# =========================
# ELIMINAR REPORTE
# =========================

@router.delete("/reportes/{id}")
def eliminar_reporte(

    id: int,

    user = Depends(get_current_user)

):

    conn = get_connection()

    cur = conn.cursor()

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

# =========================
# FINALIZAR REPORTE
# =========================

@router.put("/reportes/finalizar/{id}")
def finalizar_reporte(

    id: int,

    user = Depends(get_current_user)

):

    conn = get_connection()

    cur = conn.cursor()

    cur.execute("""

        UPDATE reportes
        SET estado_id = 3
        WHERE id = %s

    """, (id,))

    conn.commit()

    cur.close()

    conn.close()

    return {
        "mensaje": "Reporte finalizado"
    }