import axios from 'axios';
import { encode as btoa } from 'base-64'; // for React Native (or use global btoa if in browser)


// Base URL for the API
//TODO CHANGE IT
const BASE_URL = 'http://192.168.1.14:3000';


const apiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});


apiClient.interceptors.request.use(
    (config) => {
        const username = 'adm_airs3';
        const password = 'adm_airs3';
        const basicAuth = 'Basic ' + btoa(`${username}:${password}`);

        config.headers['Authorization'] = basicAuth;

        return config;
    },
    (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error)
);

export default apiClient;



