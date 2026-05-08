import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");

    const handleLogin = async () => {

        try {

            const response = await api.post("/login", null, {
                params: {
                    correo,
                    contrasena
                }
            });

            localStorage.setItem("token", response.data.access_token);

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

                <input
                    type="email"
                    placeholder="Correo"
                    style={styles.input}
                    onChange={(e) => setCorreo(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    style={styles.input}
                    onChange={(e) => setContrasena(e.target.value)}
                />

                <button
                    style={styles.button}
                    onClick={handleLogin}
                >
                    Iniciar Sesión
                </button>

            </div>

        </div>
    );
}

const styles = {

    container: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F5F0E6"
    },

    card: {
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "15px",
        width: "350px",
        boxShadow: "0px 0px 10px rgba(0,0,0,0.2)"
    },

    title: {
        textAlign: "center",
        color: "#1E3A5F"
    },

    input: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        borderRadius: "8px",
        border: "1px solid #ccc"
    },

    button: {
        width: "100%",
        padding: "12px",
        backgroundColor: "#4F8A6B",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
    }
};

export default Login;