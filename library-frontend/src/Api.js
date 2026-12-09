// Axios backend API lek HTTP requests ayakkan use cheyyunna library aanu.
import axios from "axios";

// Backend API-yude common URL BASE_URL enna variable il store cheyyunnu.
const BASE_URL = "http://127.0.0.1:8000/api/";

// API enna variable create cheythu athil custom Axios instance store cheyyunnu.
// axios.create() - Custom Axios instance create cheyyan use cheyyunna method aanu.
// baseURL - Ella API requests um start cheyyenda common backend URL aanu.
// BASE_URL - Already store cheytha backend URL value baseURL lek assign cheyyunnu.
const API = axios.create({
  baseURL: BASE_URL,
});

// REQUEST INTERCEPTOR
// Backend lek request ayakkunnathinu munpu request il access token add cheyyunnu.
API.interceptors.request.use(
  // config - Backend lek ayakkan pokunna request inde configuration details aanu.
  (config) => {
    // localStorage il ninnum access enna key use cheythu access token retrieve cheyyunnu.
    const token = localStorage.getItem("access");

    // Access token available aano ennu check cheyyunnu.
    if (token) {
      // Access token request inde Authorization header il Bearer format il add cheyyunnu.
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Token add cheytha request configuration backend lek return cheyyunnu.
    return config;
  },

  // Request interceptor-il error vannal aa error reject cheythu return cheyyunnu.
  (error) => Promise.reject(error),
);

// RESPONSE INTERCEPTOR
// Backend-il ninnum response varumbol ath check cheyyanum error handle cheyyanum use cheyyunnu.
API.interceptors.response.use(
  // Backend-il ninnum successful response vannal ath direct aayi return cheyyunnu.
  (response) => response,

  // Backend response-il error vannal ath handle cheyyan async function use cheyyunnu.
  async (error) => {
    // Error vannappol fail aaya original request-inde configuration store cheyyunnu.
    const originalRequest = error.config;

    // 401 Unauthorized error aano ennu check cheyyunnu.
    // Original request already retry cheythittillennum check cheyyunnu.
    // localStorage il refresh token available aano ennum check cheyyunnu.
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      localStorage.getItem("refresh")
    ) {
      // Ee request already retry cheyyan pokunnu ennu mark cheyyunnu.
      // Same request repeatedly retry cheyyunnath avoid cheyyan aanu.
      originalRequest._retry = true;

      // Refresh token use cheythu new access token generate cheyyan try cheyyunnu.
      try {
        // Backend-ile token/refresh/ endpoint-lek POST request ayakkunnu.
        // await - Backend response varunnath vare wait cheyyunnu.
        // refresh - localStorage il store cheytha refresh token backend lek send cheyyunnu.
        const res = await axios.post(`${BASE_URL}token/refresh/`, {
          refresh: localStorage.getItem("refresh"),
        });

        // Backend return cheytha new access token localStorage il save cheyyunnu.
        localStorage.setItem("access", res.data.access);

        // Original request-inde Authorization header-il new access token add cheyyunnu.
        originalRequest.headers.Authorization = `Bearer ${res.data.access}`;

        // New access token use cheythu original failed request veendum ayakkunnu.
        return API(originalRequest);
      } catch {
        // Refresh token invalid aayal allenkil expire aayal catch block execute cheyyunnu.

        // localStorage-il ninnum access token remove cheyyunnu.
        localStorage.removeItem("access");

        // localStorage-il ninnum refresh token remove cheyyunnu.
        localStorage.removeItem("refresh");

        // localStorage-il ninnum user role remove cheyyunnu.
        localStorage.removeItem("role");

        // localStorage-il ninnum username remove cheyyunnu.
        localStorage.removeItem("username");

        // localStorage-il ninnum email remove cheyyunnu.
        localStorage.removeItem("email");

        // User-ne login page-lek redirect cheyyunnu.
        window.location.href = "/login";
      }
    }

    // Handle cheyyatha error reject cheythu calling function-lek return cheyyunnu.
    return Promise.reject(error);
  },
);

// API enna custom Axios instance vere files-il import cheythu use cheyyan export cheyyunnu.
export default API;
