import axios from "axios";
import { API_URL } from "../../shared/services/apiConfig";

const api = axios.create({
    baseURL: `${API_URL}`,
    withCredentials: true
})

export const updateLocation = async (latitude,longitude) => {
    const response = await api.patch("/users/location", {latitude,longitude})
    return response.data
}

export const getNearbyUsers = async (latitude,longitude) => {
    const response = await api.get("/users/nearby", { params: { latitude, longitude } })
    return response.data
}