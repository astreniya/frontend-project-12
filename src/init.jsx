import i18next from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { MantineProvider, Center, Text } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import * as Sentry from '@sentry/react';
import leoProfanity from 'leo-profanity';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import App from './App.jsx';
import resources from './locales/index.js';
import createAuthStore from './store/authStore.js';
import createUiStore from './store/uiStore.js';
import { StoreContext } from './store/StoreContext.jsx';
import { ApiContext, createApiClient } from './api/chatApi.js';

const init = async (socket) => {
    const sentryDsn = import.meta.env.VITE_SENTRY_DSN;

    if (sentryDsn) {
        Sentry.init({
            dsn: sentryDsn,
            integrations: [
                Sentry.browserTracingIntegration(),
            ],
            tracesSampleRate: 1.0,
        });
    }

    leoProfanity.clearList();
    leoProfanity.add(leoProfanity.getDictionary('en'));
    leoProfanity.add(leoProfanity.getDictionary('ru'));

    const i18n = i18next.createInstance();

    await i18n
        .use(initReactI18next)
        .init({
            resources,
            lng: 'ru',
            fallbackLng: 'ru',
            interpolation: {
                escapeValue: false,
            },
        });

    const authStore = createAuthStore();
    const uiStore = createUiStore();
    const apiClient = createApiClient(authStore);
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

        const { currentChannelId, resetCurrentChannelId } = uiStore.getState();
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
        <Sentry.ErrorBoundary
            fallback={(
                <Center h="100vh">
                    <Text c="red">{i18n.t('chat.loadError')}</Text>
                </Center>
            )}
        >
            <StoreContext.Provider value={{ authStore, uiStore }}>
                <ApiContext.Provider value={apiClient}>
                    <I18nextProvider i18n={i18n}>
                        <QueryClientProvider client={queryClient}>
                            <MantineProvider>
                                <Notifications position="top-right" />
                                <App />
                            </MantineProvider>
                        </QueryClientProvider>
                    </I18nextProvider>
                </ApiContext.Provider>
            </StoreContext.Provider>
        </Sentry.ErrorBoundary>
    );
};

export default init;
