import { Configuration } from '../swagger/api-client/configuration';
import { DefaultApi,User } from '../swagger/api-client/api';
import apiClient from '../api/apiClient';
import {getBasicAuthHeader} from "../api/authApi.ts";
import {AxiosError} from "axios";



const api = new DefaultApi(
  new Configuration({
    basePath: 'http://10.0.2.2:8080/v1', 
  })
);

export class UserService {
  static async getAllUsers(): Promise<User[]> {
    try {
      const response = await api.getUsers();
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  static async getUserById(id: number): Promise<User> {
    try {
      const response = await api.getUserById(id);
      return response.data;
    } catch (error) {
      console.error(`Error fetching user with ID ${id}:`, error);
      throw error;
    }
  }


  static async fetchStatus() {
    // try {
    //   const response = await apiClient.get('/health/status?username=adm_airs3&password=adm_airs3');
    //   // @ts-ignore
    //   console.log('Full URL:', response.config.baseURL + response.config.url);
    //
    //   return {
    //     status: response.status,
    //     data: response.data
    //   };
    // } catch (error) {
    //   const axiosError = error as AxiosError;
    //   console.log("Error  "+axiosError)
    // }


    try {
      const response = await apiClient.get('/');
      // @ts-ignore
      console.log('Full URL:', response.config.baseURL + response.config.url);

      return {
        status: response.status,
        data: response.data
      };
    } catch (error) {
      const axiosError = error as AxiosError;

      if (axiosError.response) {

        console.error('HTTP Status:', axiosError.response.status);        // e.g., 401, 500
        console.error('Response data:', axiosError.response.data);         // Server response body
      } else {
        console.error('No response received:', axiosError.message);        // Network error or timeout
      }

      const authHeader = getBasicAuthHeader();

      if (authHeader) {
        const base64Part = authHeader.split(' ')[1]; // get just the Base64 part
        let decoded: string;
        // @ts-ignore
        //decoded = Buffer.from(base64Part, 'base64').toString(); // "username:password"
        decoded = atob(base64Part);
        console.log('Decoded credentials:', decoded);

        const [username, password] = decoded.split(':');
        console.log('Username:', username);
        console.log('Password:', password);
      }





      console.log('DF Auth Header:', authHeader);
      // ✅ Log the full URL that failed, if available
      if (axiosError.config) {
        const fullUrl = (axiosError.config.baseURL || '') + axiosError.config.url;
        console.error('Request failed at URL:', fullUrl);
      }

      // Log full error
      console.error('Error fetching data:', axiosError.message);
      throw error;
    }
  }


}
