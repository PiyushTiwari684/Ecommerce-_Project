import axios from "axios";

export const AxiosInstance = axios.create({
    baseURL:import.meta.env.VITE_BACKEND_URL,
    withCredentials:true
});

// withcredentials true se kya backend me jaha bhi browser me cookies use hue wo browser ke saath communicate karne me help karege 