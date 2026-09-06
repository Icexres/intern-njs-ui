import axios from "axios";

export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log("Request:", config.method, config.url);

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log("Response:", response.status);

    return response;
  },

  (error) => {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        const status = error.response.status;

        switch (status) {
          case 401:
            console.error("Unauthorized");
            break;

          case 403:
            console.error("Forbidden");
            break;

          case 404:
            console.error("Resource not found");
            break;

          case 500:
            console.error("Server error");
            break;

          default:
            console.error(`API Error: ${status}`);
        }
      } else {
        console.error("Network error or server unavailable");
      }
    } else {
      console.error("Unexpected error:", error);
    }

    return Promise.reject(error);
  }
);