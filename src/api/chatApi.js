import axios from 'axios';
import { useQuery, useMutation } from '@tanstack/react-query';
import useAuthStore from '../store/authStore.js';
import routes from '../routes.js';

const apiClient = axios.create();

apiClient.interceptors.request.use((config) => {
    const { token } = useAuthStore.getState();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            useAuthStore.getState().logout();
        }
        return Promise.reject(error);
    },
);

export const useChannels = () => useQuery({
    queryKey: ['channels'],
    queryFn: async () => {
        const { data } = await apiClient.get(routes.channelsPath());
        return data;
    },
});

export const useMessages = () => useQuery({
    queryKey: ['messages'],
    queryFn: async () => {
        const { data } = await apiClient.get(routes.messagesPath());
        return data;
    },
});

export const useSendMessage = () => useMutation({
    mutationFn: async (newMessage) => {
        const { data } = await apiClient.post(routes.messagesPath(), newMessage);
        return data;
    },
});

export const useAddChannel = () => useMutation({
    mutationFn: async (name) => {
        const { data } = await apiClient.post(routes.channelsPath(), { name });
        return data;
    },
});

export const useRemoveChannel = () => useMutation({
    mutationFn: async (id) => {
        const { data } = await apiClient.delete(routes.channelPath(id));
        return data;
    },
});

export const useRenameChannel = () => useMutation({
    mutationFn: async ({ id, name }) => {
        const { data } = await apiClient.patch(routes.channelPath(id), { name });
        return data;
    },
});


export default apiClient;
