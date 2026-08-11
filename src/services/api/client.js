import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Base URL is centralized here so swapping the mock backend for a real one
// later is a one-line change.
export const BASE_URL = 'https://api.nexachat.app/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@nexachat/auth_token');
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
