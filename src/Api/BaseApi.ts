import axios from 'axios';
import { store } from '../Redux/store';
import logout from '../Redux/slices/authSlice';
import Toast from 'react-native-toast-message';

const api = axios.create({
  baseURL: 'http://15.206.16.230:4047/api/v1',

  timeout: 15000,
});

// ✅ Request interceptor
import type { InternalAxiosRequestConfig } from 'axios';

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const state = store.getState();
    console.log('Current Redux State:', state);
    const token = state?.auth?.token;
    console.log('jwtToken:', token);
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log('➡️ API Request', {
      url: `${config.baseURL}${config.url}`,
      method: config.method,
      params: config.params,
      body: config.data,
      headers: config.headers,
    });

    return config;
  },
  error => {
    console.error('❌ Request Error:', error.message);
    Toast.show({
      type: 'error',
      text1: 'Request Error',
      text2: error.message || 'Something went wrong',
    });
    return Promise.reject(error);
  },
);

// ✅ Response interceptor
api.interceptors.response.use(
  response => {
    console.log('✅ API Response', {
      url: response.config.url,
      status: response.status,
      data: response.data,
    });

    // if (response.data?.message) {
    //   Toast.show({
    //     type: "success",
    //     text1: "Success",
    //     text2: response.data.message,
    //   });
    // }

    return response.data; // directly return data
  },
  error => {
    if (error.response) {
      console.error('❌ API Error', {
        url: error.config.url,
        status: error.response.status,
        data: error.response.data,
      });

      if (error.response.status === 401) store.dispatch(logout());

      Toast.show({
        type: 'error',
        text1: 'API Error',
        text2:
          error.response.data?.message || `Status: ${error.response.status}`,
      });
    } else {
      console.error('❌ Network Error:', error.message);
      Toast.show({
        type: 'error',
        text1: 'Network Error',
        text2: error.message || 'Something went wrong',
      });
    }

    return Promise.reject(error);
  },
);

export default api;
