import { showToast } from '@/utils';
import axios, { AxiosError } from 'axios';
import { getItem, setItem } from 'expo-secure-store';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

api.interceptors.request.use(
  async config => {
    const token = getItem('token');
    if (config.url === '/login') {
      return config;
    } else {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    }
  },
  async (error: AxiosError) => {
    console.error(error);
    return Promise.reject(error);
  },
);

export const forbiddenInterceptor = async (fun: () => void) => {
  api.interceptors.response.use(
    response => response,
    (error: AxiosError) => {
      const data = error.response?.data as { reason?: string };
      const status = error.response?.status;

      if (data?.reason) {
        showToast({
          title: 'Erro',
          subtitle: data.reason,
          variant: 'error',
        });
      }

      if (status === 401) {
        setItem('token', '');
        setItem('user', '');
        fun();
      }

      if (status === 403 && !data?.reason) {
        showToast({
          title: 'Acesso negado',
          subtitle: 'Você não tem permissão para realizar esta ação.',
          variant: 'error',
        });
      }

      return Promise.reject(error);
    },
  );
};
