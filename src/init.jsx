import React from 'react';
import { MantineProvider } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '@mantine/core/styles.css';
import App from './App.jsx';

const init = async (socket) => {
    const queryClient = new QueryClient();

    socket.on('newMessage', (newMessage) => {
        queryClient.setQueryData(['messages'], (oldMessages = []) => {
            const exists = oldMessages.some((msg) => msg.id === newMessage.id);
            return exists ? oldMessages : [...oldMessages, newMessage];
        });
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
