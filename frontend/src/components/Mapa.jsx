import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Fix iconos Leaflet
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

    iconUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

    shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function Mapa({ reportes }) {

    return (

        <div style={styles.container}>

            <h2>Mapa de Incidencias</h2>

            <MapContainer
                center={[4.60971, -74.08175]}
                zoom={13}
                style={styles.map}
            >

                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {reportes.map((reporte) => (

                    <Marker
                        key={reporte[0]}
                        position={[reporte[3], reporte[4]]}
                    >

                        <Popup>

                            <strong>
                                {reporte[1]}
                            </strong>

                            <br />

                            {reporte[5] && (
                                <img
                                    src={`http://127.0.0.1:8000/${reporte[5]}`}
                                    alt="reporte"
                                    width="200"
                                />
                            )}

                        </Popup>

                    </Marker>

                ))}

            </MapContainer>

        </div>
    );
}

const styles = {

    container: {
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "20px"
    },

    map: {
        width: "100%",
        height: "500px",
        borderRadius: "10px"
    }
};

export default Mapa;