import { useState } from "react";
import api from "../services/api";

function Registro() {

    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");

    const handleRegistro = async () => {

        try {

            await api.post("/registro", null, {
                params: {
                    nombre,
                    correo,
                    contrasena
                }
            });

            alert("Usuario registrado");

        } catch (error) {
            alert("Error al registrar");
        }
    };

    return (
        <div>

            <h1>Registro</h1>

            <input
                type="text"
                placeholder="Nombre"
                onChange={(e) => setNombre(e.target.value)}
            />

            <input
                type="email"
                placeholder="Correo"
                onChange={(e) => setCorreo(e.target.value)}
            />

            <input
                type="password"
                placeholder="Contraseña"
                onChange={(e) => setContrasena(e.target.value)}
            />

            <button onClick={handleRegistro}>
                Registrarse
            </button>

        </div>
    );
}

export default Registro;