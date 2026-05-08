import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (

        <div style={styles.navbar}>

            <div>
                <h1 style={styles.logo}>
                    Sistema de Incidencias Urbanas
                </h1>

                <p style={styles.subtitle}>
                    Plataforma ciudadana de reportes
                </p>
            </div>

            <button style={styles.button} onClick={logout}>
                Cerrar sesión
            </button>

        </div>
    );
}

const styles = {

    navbar: {
        background: "linear-gradient(to right, #0F172A, #1E293B)",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
    },

    logo: {
        fontSize: "28px"
    },

    subtitle: {
        marginTop: "5px",
        color: "#CBD5E1"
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

export default Navbar;
