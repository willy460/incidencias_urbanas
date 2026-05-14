import api from "../services/api";

function ReportesList({

    reportes,
    cargarReportes

}) {

    const eliminarReporte = async (id) => {

        await api.delete(`/reportes/${id}`);

        cargarReportes();
    };

    const finalizarReporte = async (id) => {

        await api.put(`/reportes/finalizar/${id}`);

        cargarReportes();
    };

    return (

        <div>

            <h2 style={styles.title}>
                Reportes
            </h2>

            {reportes.map((reporte) => (

                <div
                    key={reporte[0]}
                    style={styles.card}
                >

                    <h3>
                        {reporte[1]}
                    </h3>

                    <p>
                        Categoría:
                        {" "}
                        {reporte[6]}
                    </p>

                    <p>
                        Fecha:
                        {" "}
                        {new Date(reporte[2]).toLocaleString()}
                    </p>

                    {reporte[5] && (

                        <img
                            src={`http://127.0.0.1:8000/${reporte[5]}`}
                            alt="reporte"
                            style={styles.image}
                        />

                    )}

                    <div style={styles.buttons}>

                        <button
                            style={styles.finalizar}
                            onClick={() =>
                                finalizarReporte(reporte[0])
                            }
                        >
                            Finalizar
                        </button>

                        <button
                            style={styles.eliminar}
                            onClick={() =>
                                eliminarReporte(reporte[0])
                            }
                        >
                            Eliminar
                        </button>

                    </div>

                </div>
            ))}

        </div>
    );
}

const styles = {

    title: {

        marginBottom: "20px"
    },

    card: {

        backgroundColor: "white",

        padding: "20px",

        borderRadius: "15px",

        marginBottom: "20px"
    },

    image: {

        width: "100%",

        maxWidth: "350px",

        marginTop: "15px",

        borderRadius: "10px"
    },

    buttons: {

        display: "flex",

        gap: "10px",

        marginTop: "15px"
    },

    finalizar: {

        backgroundColor: "#2563EB",

        color: "white",

        border: "none",

        padding: "10px 15px",

        borderRadius: "8px"
    },

    eliminar: {

        backgroundColor: "#DC2626",

        color: "white",

        border: "none",

        padding: "10px 15px",

        borderRadius: "8px"
    }
};

export default ReportesList;