import { useState } from "react";

import api from "../services/api";

import {
    MapContainer,
    TileLayer,
    Marker,
    useMapEvents
} from "react-leaflet";

function LocationMarker({ setUbicacion }) {

    const [position, setPosition] = useState(null);

    useMapEvents({

        click(e) {

            setPosition(e.latlng);

            setUbicacion(e.latlng);
        },
    });

    return position === null
        ? null
        : <Marker position={position}></Marker>;
}

function ReporteForm({ cargarReportes }) {

    const [descripcion, setDescripcion] = useState("");

    const [categoria, setCategoria] = useState("");

    const [file, setFile] = useState(null);

    const [ubicacion, setUbicacion] = useState(null);

    const crearReporte = async () => {

        if (!descripcion || !categoria || !ubicacion) {

            alert("Completa todos los campos");

            return;
        }

        const formData = new FormData();

        formData.append("descripcion", descripcion);

        formData.append("categoria_id", categoria);

        formData.append("latitud", ubicacion.lat);

        formData.append("longitud", ubicacion.lng);

        if (file) {

            formData.append("file", file);
        }

        try {

            await api.post("/reportes", formData, {

                headers: {
                    "Content-Type": "multipart/form-data"
                }

            });

            alert("Reporte creado");

            setDescripcion("");

            setCategoria("");

            setFile(null);

            setUbicacion(null);

            cargarReportes();

        } catch (error) {

            console.log(error);

            alert("Error");
        }
    };

    return (

        <div style={styles.form}>

            <h2 style={styles.title}>
                Crear Reporte
            </h2>

            <textarea
                style={styles.textarea}
                value={descripcion}
                onChange={(e) =>
                    setDescripcion(e.target.value)
                }
                placeholder="Describe la incidencia"
            />

            <select
                style={styles.select}
                value={categoria}
                onChange={(e) =>
                    setCategoria(e.target.value)
                }
            >

                <option value="">
                    Selecciona categoría
                </option>

                <option value="1">
                    Basura
                </option>

                <option value="2">
                    Alumbrado
                </option>

                <option value="3">
                    Bache
                </option>

                <option value="4">
                    Inundación
                </option>

                <option value="5">
                    Semáforo
                </option>

                <option value="6">
                    Vandalismo
                </option>

                <option value="7">
                    Hueco
                </option>

                <option value="8">
                    Otro
                </option>

            </select>

            <input
                type="file"
                style={styles.input}
                onChange={(e) =>
                    setFile(e.target.files[0])
                }
            />

            <MapContainer
                center={[4.60971, -74.08175]}
                zoom={13}
                style={styles.map}
            >

                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <LocationMarker
                    setUbicacion={setUbicacion}
                />

            </MapContainer>

            <button
                style={styles.button}
                onClick={crearReporte}
            >
                Crear Reporte
            </button>

        </div>
    );
}

const styles = {

    form: {

        backgroundColor: "white",

        padding: "25px",

        borderRadius: "15px",

        marginBottom: "20px"
    },

    title: {

        marginBottom: "20px",

        color: "#0F172A"
    },

    textarea: {

        width: "100%",

        minHeight: "120px",

        padding: "15px",

        borderRadius: "10px",

        border: "1px solid #CBD5E1",

        marginBottom: "15px"
    },

    select: {

        width: "100%",

        padding: "12px",

        borderRadius: "10px",

        border: "1px solid #CBD5E1",

        marginBottom: "15px"
    },

    input: {

        marginBottom: "15px"
    },

    map: {

        width: "100%",

        height: "300px",

        borderRadius: "12px",

        marginBottom: "20px"
    },

    button: {

        width: "100%",

        backgroundColor: "#16A34A",

        color: "white",

        border: "none",

        padding: "14px",

        borderRadius: "10px",

        fontWeight: "bold"
    }
};

export default ReporteForm;