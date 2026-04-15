// Detect current host dynamically to support local IP/Mobile/LAN access
export const getBaseUrl = () => {
    // Check if a backend URL is provided via environment variables (for production)
    const envUrl = import.meta.env.VITE_BACKEND_URL;
    if (envUrl) return envUrl;

    const hostname = window.location.hostname;
    // Always use machine IP/hostname on port 3000 for backend
    return `http://${hostname}:3000`;
};

export const BASE_URL = getBaseUrl();
export const API_URL = `${BASE_URL}/api`;
