import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { appConstants } from "../../constants/constants"

export const BASE_URL = appConstants.API_URL

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error?.response?.data || error),
);

export default apiClient;
