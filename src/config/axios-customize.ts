import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { Mutex } from "async-mutex";
import { store } from "@/redux/store";
import { logout, loginSuccess } from "@/redux/slice/authSlice";

const instance = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL as string,
    withCredentials: true,
});

const mutex = new Mutex();
const NO_RETRY_HEADER = "x-no-retry";

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
    headers: any;
    [NO_RETRY_HEADER]?: string;
}

/**
 * Refresh access token khi hết hạn
 */
const handleRefreshToken = async (): Promise<string | null> => {
    return await mutex.runExclusive(async () => {
        try {
            const refresh = localStorage.getItem("refresh_token");
            if (!refresh) return null;

            const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/refresh/`, {
                refresh,
            });

            if (res.data?.access) {
                const access = res.data.access;
                localStorage.setItem("access_token", access);

                // Cập nhật lại Redux state
                const userString = localStorage.getItem("user");
                const user = userString ? JSON.parse(userString) : {};
                store.dispatch(loginSuccess({ access, refresh, user }));

                return access;
            }
            return null;
        } catch (err) {
            console.error("Refresh token failed", err);
            store.dispatch(logout());
            return null;
        }
    });
};

/**
 * Request Interceptor
 * → Gắn access_token vào Header
 */
instance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("access_token");
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        if (config.headers) {
            config.headers.Accept = "application/json";
            config.headers["Content-Type"] = "application/json; charset=utf-8";
        }
        return config;
    },
    (error) => Promise.reject(error)
);

/**
 * Response Interceptor
 * → Tự refresh token nếu 401
 */
instance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as CustomAxiosRequestConfig;

        // Nếu 401 và chưa retry → thử refresh token
        if (
            error.response?.status === 401 &&
            originalRequest &&
            originalRequest.headers &&
            !originalRequest.headers[NO_RETRY_HEADER]
        ) {
            const newAccessToken = await handleRefreshToken();
            if (newAccessToken && originalRequest.headers) {
                originalRequest.headers[NO_RETRY_HEADER] = "true";
                originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
                return instance(originalRequest);
            }
        }

        // Nếu refresh thất bại → logout
        if (error.response?.status === 401) {
            store.dispatch(logout());
        }

        return Promise.reject(error);
    }
);

export default instance;