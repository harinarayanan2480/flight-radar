
import axios from "axios";

const apiClient = axios.create({
    timeout: 8000,
    headers: {
        "Content-Type": "application/json",
        "User-Agent": "FlightRadar-StudentProject/1.0",
    },
});

export default apiClient;
