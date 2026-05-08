import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import ReporteForm from "../components/ReporteForm";
import ReportesList from "../components/ReportesList";
import Mapa from "../components/Mapa";

import api from "../services/api";

function Dashboard() {

    const [reportes, setReportes] = useState([]);

    const cargarReportes = async () => {

        try {

            const response = await api.get("/reportes");

            setReportes(response.data.reportes);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        cargarReportes();
    }, []);

    return (

        <div>

            <Navbar />

            <div style={styles.container}>

                <ReporteForm cargarReportes={cargarReportes} />

                <Mapa reportes={reportes} />

                <ReportesList
                    reportes={reportes}
                    cargarReportes={cargarReportes}
                />

            </div>

        </div>
    );
}

const styles = {

    container: {
        padding: "30px",
        maxWidth: "1200px",
        margin: "0 auto"
    }
};

export default Dashboard;