import api from "../services/api";

function ReportesList({ reportes, cargarReportes }) {

    const eliminarReporte = async (id) => {

        const confirmar = window.confirm("¿Eliminar reporte?");

        if (!confirmar) return;

        try {

            await api.delete(`/reportes/${id}`);

            alert("Reporte eliminado");

            cargarReportes();

        } catch (error) {
            console.log(error);
        }
    };

    return (

        <div>

            <h2 style={styles.title}>
                Mis Reportes
            </h2>

            {reportes.map((reporte) => (

                <div key={reporte[0]} style={styles.card}>

                    <div style={styles.header}>

                        <h3>{reporte[1]}</h3>

                        <button
                            style={styles.deleteButton}
                            onClick={() => eliminarReporte(reporte[0])}
                        >
                            Eliminar
                        </button>

                    </div>

                    <p>
                        Fecha: {new Date(reporte[2]).toLocaleString()}
                    </p>

                    <p>
                        Latitud: {reporte[3]}
                    </p>

                    <p>
                        Longitud: {reporte[4]}
                    </p>

                    {reporte[5] && (
                        <img
                            src={`http://127.0.0.1:8000/${reporte[5]}`}
                            alt="reporte"
                            style={styles.image}
                        />
                    )}

                </div>
            ))}
        </div>
    );
}

const styles = {

    title: {
        fontSize: "24px",
        marginBottom: "20px"
    },

    card: {
        backgroundColor: "white",
        padding: "20px",
        marginBottom: "15px",
        borderRadius: "12px"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "10px"
    },

    deleteButton: {
        backgroundColor: "#EF4444",
        color: "white",
        border: "none",
        padding: "10px 15px",
        borderRadius: "8px",
        cursor: "pointer"
    },

    image: {
        width: "100%",
        maxWidth: "300px",
        borderRadius: "10px"
    }
};

export default ReportesList;
