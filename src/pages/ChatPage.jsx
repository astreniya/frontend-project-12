import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Paper, Grid, Center, Loader, Stack, Text } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import Navbar from '../components/Navbar.jsx';
import ChannelsList from '../components/ChannelsList.jsx';
import MessagesBox from '../components/MessagesBox.jsx';
import ChannelModals from '../components/modals/ChannelModals.jsx';
import { useChannels, useMessages } from '../api/chatApi.js';
import { useUiStore } from '../store/StoreContext.jsx';

const ChatPage = () => {
    const { t } = useTranslation();

    const {
        data: channels = [],
        isLoading: isChannelsLoading,
        isError: isChannelsError,
    } = useChannels();

    const {
        data: messages = [],
        isLoading: isMessagesLoading,
        isError: isMessagesError,
    } = useMessages();

    const currentChannelId = useUiStore((state) => state.currentChannelId);

    useEffect(() => {
        if (isChannelsError || isMessagesError) {
            notifications.show({
                message: t('notifications.loadError'),
                color: 'red',
            });
        }
    }, [isChannelsError, isMessagesError, t]);

    if (isChannelsLoading || isMessagesLoading) {
        return (
            <Center h="100vh">
                <Loader size="lg" />
            </Center>
        );
    }

    if (isChannelsError || isMessagesError) {
        return (
            <Center h="100vh">
                <Text c="red">{t('chat.loadError')}</Text>
            </Center>
        );
    }

    const currentChannel = channels.find((ch) => ch.id === currentChannelId) || channels;
    const channelMessages = messages.filter((msg) => msg.channelId === currentChannel?.id);

    return (
        <Stack h="100vh" gap={0} bg="gray.1">
            <Navbar />
            <Container size="xl" py="md" flex={1} w="100%" style={{ overflow: 'hidden' }}>
                <Paper withBorder shadow="sm" h="100%" style={{ overflow: 'hidden' }}>
                    <Grid h="100%" gutter={0} styles={{ inner: { height: '100%' } }}>
                        <Grid.Col span={{ base: 4, sm: 3 }} h="100%" style={{ minWidth: 0 }}>
                            <ChannelsList channels={channels} />
                        </Grid.Col>
                        <Grid.Col span={{ base: 8, sm: 9 }} h="100%" style={{ minWidth: 0 }}>
                            <MessagesBox currentChannel={currentChannel} messages={channelMessages} />
                        </Grid.Col>
                    </Grid>
                </Paper>
            </Container>
            <ChannelModals />
        </Stack>
    );
};

export default ChatPage;
