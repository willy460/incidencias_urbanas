import { useState } from "react";

import api from "../services/api";

import {

    useNavigate

} from "react-router-dom";

function Login() {

    const navigate = useNavigate();
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const handleLogin = async () => {

        if (!correo || !contrasena) {

            alert("Completa todos los campos");

            return;
        }

        try {

            const response = await api.post(

                "/login",

                null,

                {
                    params: {
                        correo,
                        contrasena
                    }
                }
            );

            localStorage.setItem(

                "token",

                response.data.access_token
            );

            navigate("/dashboard");

        } catch (error) {

            alert("Credenciales incorrectas");
        }
    };

    return (

        <div style={styles.container}>

            <div style={styles.card}>

                <h1 style={styles.title}>
                    Incidencias Urbanas
                </h1>

                <p style={styles.subtitle}>
                    Sistema Digital de Reporte Ciudadano
                </p>

                <input
                    type="email"
                    placeholder="Correo electrónico"
                    style={styles.input}
                    value={correo}
                    onChange={(e) =>
                        setCorreo(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    style={styles.input}
                    value={contrasena}
                    onChange={(e) =>
                        setContrasena(e.target.value)
                    }
                />

                <button
                    style={styles.button}
                    onClick={handleLogin}
                >
                    Iniciar Sesión
                </button>

                <p style={styles.registerText}>

                    ¿No tienes cuenta?

                    <span
                        style={styles.link}
                        onClick={() =>
                            navigate("/registro")
                        }
                    >
                        {" "}
                        Registrarme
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

        width: "400px",

        backgroundColor: "white",

        padding: "40px",

        borderRadius: "20px",

        boxShadow: "0 10px 30px rgba(0,0,0,0.25)"
    },

    title: {

        textAlign: "center",

        color: "#0F172A",

        fontSize: "34px",

        marginBottom: "10px"
    },

    subtitle: {

        textAlign: "center",

        color: "#64748B",

        marginBottom: "30px"
    },

    input: {

        width: "100%",

        padding: "14px",

        marginBottom: "18px",

        borderRadius: "10px",

        border: "1px solid #CBD5E1",

        fontSize: "15px",

        outline: "none"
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

        cursor: "pointer",

        transition: "0.3s"
    },

    registerText: {

        marginTop: "20px",

        textAlign: "center",

        color: "#475569"
    },

    link: {

        color: "#2563EB",

        fontWeight: "bold",

        cursor: "pointer"
    }
};

export default Login;