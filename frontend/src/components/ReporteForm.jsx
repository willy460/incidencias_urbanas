import { useState } from "react";
import api from "../services/api";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

function LocationMarker({ setUbicacion }) {

    const [position, setPosition] = useState(null);

    useMapEvents({
        click(e) {
            setPosition(e.latlng);
            setUbicacion(e.latlng);
        },
    });

    return position === null ? null : (
        <Marker position={position}></Marker>
    );
}

function ReporteForm({ cargarReportes }) {

    const [descripcion, setDescripcion] = useState("");
    const [file, setFile] = useState(null);
    const [ubicacion, setUbicacion] = useState(null);

    const crearReporte = async () => {

        if (!ubicacion) {
            alert("Selecciona una ubicación en el mapa");
            return;
        }

        const formData = new FormData();

        formData.append("descripcion", descripcion);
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

            alert("Reporte creado correctamente");

            setDescripcion("");
            setFile(null);
            setUbicacion(null);
        } catch (error) {
            console.log(error);
        }
    };

    return (

        <div style={styles.form}>

            <h2 style={styles.title}>Crear Reporte</h2>

            <div style={styles.inputGroup}>
                <label style={styles.label}>Descripción:</label>
                <textarea
                    style={styles.textarea}
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    placeholder="Describe la incidencia..."
                />
            </div>

            <div style={styles.inputGroup}>
                <label style={styles.label}>Imagen:</label>
                <input
                    type="file"
                    style={styles.input}
                    onChange={(e) => setFile(e.target.files[0])}
                />
            </div>

            <div style={styles.inputGroup}>
                <label style={styles.label}>Ubicación:</label>
                <MapContainer
                    center={[40.7128, -74.0060]}
                    zoom={13}
                    style={{ height: "300px", width: "100%" }}
                >
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    <LocationMarker setUbicacion={setUbicacion} />
                </MapContainer>
            </div>

            <button style={styles.button} onClick={crearReporte}>
                Crear Reporte
            </button>

        </div>
    );
}

const styles = {

    form: {
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    },

    title: {
        fontSize: "24px",
        marginBottom: "20px"
    },

    inputGroup: {
        marginBottom: "15px"
    },

    label: {
        display: "block",
        marginBottom: "5px"
    },

    textarea: {
        width: "100%",
        padding: "10px",
        borderRadius: "4px",
        border: "1px solid #ccc"
    },

    input: {
        width: "100%",
        padding: "10px",
        borderRadius: "4px",
        border: "1px solid #ccc"
    },

    button: {
        backgroundColor: "#16A34A",
        color: "white",
        border: "none",
        padding: "10px 15px",
        borderRadius: "8px",
        cursor: "pointer"
    }
};

export default ReporteForm;