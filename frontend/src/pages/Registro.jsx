import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";

function Registro() {

    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");

    const [correo, setCorreo] = useState("");

    const [contrasena, setContrasena] = useState("");

    const registrar = async () => {

        if (!nombre || !correo || !contrasena) {

            alert("Completa todos los campos");

            return;
        }

        try {

            await api.post("/registro", null, {

                params: {

                    nombre,
                    correo,
                    contrasena

                }

            });

            alert("Usuario registrado correctamente");

            navigate("/");

        } catch (error) {

            console.log(error);

            alert("Error al registrar");
        }
    };

    return (

        <div style={styles.container}>

            <div style={styles.card}>

                <h1 style={styles.title}>
                    Crear Cuenta
                </h1>

                <p style={styles.subtitle}>
                    Sistema de Reporte de Incidencias Urbanas
                </p>

                <input
                    style={styles.input}
                    type="text"
                    placeholder="Nombre completo"
                    value={nombre}
                    onChange={(e) =>
                        setNombre(e.target.value)
                    }
                />

                <input
                    style={styles.input}
                    type="email"
                    placeholder="Correo electrónico"
                    value={correo}
                    onChange={(e) =>
                        setCorreo(e.target.value)
                    }
                />

                <input
                    style={styles.input}
                    type="password"
                    placeholder="Contraseña"
                    value={contrasena}
                    onChange={(e) =>
                        setContrasena(e.target.value)
                    }
                />

                <button
                    style={styles.button}
                    onClick={registrar}
                >
                    Registrarme
                </button>

                <p style={styles.loginText}>

                    ¿Ya tienes cuenta?

                    <span
                        style={styles.link}
                        onClick={() => navigate("/")}
                    >
                        {" "}
                        Inicia sesión
                    </span>

                </p>

            </div>

        </div>
    );
}

const styles = {

    container: {

        minHeight: "100vh",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        background:
            "linear-gradient(135deg, #0F172A, #1E293B)"
    },

    card: {

        backgroundColor: "white",

        padding: "40px",

        borderRadius: "20px",

        width: "400px",

        boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
    },

    title: {

        textAlign: "center",

        marginBottom: "10px",

        color: "#0F172A",

        fontSize: "32px"
    },

    subtitle: {

        textAlign: "center",

        marginBottom: "30px",

        color: "#64748B"
    },

    input: {

        width: "100%",

        padding: "14px",

        marginBottom: "18px",

        borderRadius: "10px",

        border: "1px solid #CBD5E1",

        fontSize: "15px"
    },

    button: {

        width: "100%",

        padding: "14px",

        backgroundColor: "#16A34A",

        color: "white",

        border: "none",

        borderRadius: "10px",

        fontSize: "16px",

        fontWeight: "bold",

        cursor: "pointer"
    },

    loginText: {

        marginTop: "20px",

        textAlign: "center",

        color: "#475569"
    },

    link: {

        color: "#2563EB",

        cursor: "pointer",

        fontWeight: "bold"
    }
};

export default Registro;