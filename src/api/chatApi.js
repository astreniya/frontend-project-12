import { createContext, useContext } from 'react';
import axios from 'axios';
import { useQuery, useMutation } from '@tanstack/react-query';
import routes from '../routes.js';

export const ApiContext = createContext(null);

export const createApiClient = (authStore) => {
    const apiClient = axios.create();

    apiClient.interceptors.request.use((config) => {
        const { token } = authStore.getState();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    apiClient.interceptors.response.use(
        (response) => response,
        (error) => {
            if (error.response?.status === 401) {
                authStore.getState().logout();
            }
            return Promise.reject(error);
        },
    );

    return apiClient;
};

export const useApiClient = () => {
    const client = useContext(ApiContext);
    if (!client) throw new Error('Missing ApiProvider');
    return client;
};

export const useChannels = () => {
    const apiClient = useApiClient();
    return useQuery({
        queryKey: ['channels'],
        queryFn: async () => {
            const { data } = await apiClient.get(routes.channelsPath());
            return data;
        },
    });
};

export const useMessages = () => {
    const apiClient = useApiClient();
    return useQuery({
        queryKey: ['messages'],
        queryFn: async () => {
            const { data } = await apiClient.get(routes.messagesPath());
            return data;
        },
    });
};

export const useSendMessage = () => {
    const apiClient = useApiClient();
    return useMutation({
        mutationFn: async (newMessage) => {
            const { data } = await apiClient.post(routes.messagesPath(), newMessage);
            return data;
        },
    });
};

export const useAddChannel = () => {
    const apiClient = useApiClient();
    return useMutation({
        mutationFn: async (name) => {
            const { data } = await apiClient.post(routes.channelsPath(), { name });
            return data;
        },
    });
};

export const useRemoveChannel = () => {
    const apiClient = useApiClient();
    return useMutation({
        mutationFn: async (id) => {
            const { data } = await apiClient.delete(routes.channelPath(id));
            return data;
        },
    });
};

export const useRenameChannel = () => {
    const apiClient = useApiClient();
    return useMutation({
        mutationFn: async ({ id, name }) => {
            const { data } = await apiClient.patch(routes.channelPath(id), { name });
            return data;
        },
    });
};
