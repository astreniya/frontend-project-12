import React from 'react';
import { MantineProvider } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '@mantine/core/styles.css';
import App from './App.jsx';
import useUiStore from './store/uiStore.js';

const init = async (socket) => {
    const queryClient = new QueryClient();

    socket.on('newMessage', (newMessage) => {
        queryClient.setQueryData(['messages'], (oldMessages = []) => {
            const exists = oldMessages.some((msg) => msg.id === newMessage.id);
            return exists ? oldMessages : [...oldMessages, newMessage];
        });
    });

    socket.on('newChannel', (newChannel) => {
        queryClient.setQueryData(['channels'], (oldChannels = []) => {
            const exists = oldChannels.some((ch) => ch.id === newChannel.id);
            return exists ? oldChannels : [...oldChannels, newChannel];
        });
    });

    socket.on('removeChannel', ({ id }) => {
        queryClient.setQueryData(['channels'], (oldChannels = []) => (
            oldChannels.filter((ch) => ch.id !== id)
        ));
        queryClient.setQueryData(['messages'], (oldMessages = []) => (
            oldMessages.filter((msg) => msg.channelId !== id)
        ));

        const { currentChannelId, resetCurrentChannelId } = useUiStore.getState();
        if (currentChannelId === id) {
            resetCurrentChannelId();
        }
    });

    socket.on('renameChannel', (updatedChannel) => {
        queryClient.setQueryData(['channels'], (oldChannels = []) => (
            oldChannels.map((ch) => (ch.id === updatedChannel.id ? updatedChannel : ch))
        ));
    });

    return (
        <QueryClientProvider client={queryClient}>
            <MantineProvider>
                <App />
            </MantineProvider>
        </QueryClientProvider>
    );
};

export default init;
