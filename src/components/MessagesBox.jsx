import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import leoProfanity from 'leo-profanity';
import { Stack, Box, Text, ScrollArea, TextInput, ActionIcon, Group } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconSend } from '@tabler/icons-react';
import { useSendMessage } from '../api/chatApi.js';
import useAuthStore from '../store/authStore.js';

const MessagesBox = ({ currentChannel, messages }) => {
    const { t } = useTranslation();
    const [body, setBody] = useState('');
    const [sendError, setSendError] = useState(null);
    const username = useAuthStore((state) => state.username);
    const { mutateAsync: sendMessage, isPending } = useSendMessage();

    const inputRef = useRef(null);
    const viewportRef = useRef(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, [currentChannel?.id, isPending]);

    useEffect(() => {
        if (viewportRef.current) {
            viewportRef.current.scrollTo({
                top: viewportRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [messages.length, currentChannel?.id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const trimmedBody = body.trim();
        if (!trimmedBody || !currentChannel) return;

        setSendError(null);
        const cleanedBody = leoProfanity.clean(trimmedBody);

        try {
            await sendMessage({
                body: cleanedBody,
                channelId: currentChannel.id,
                username,
            });
            setBody('');
        } catch (error) {
            setSendError(t('chat.sendError'));
            notifications.show({
                message: t('notifications.networkError'),
                color: 'red',
            });
        }
    };

    return (
        <Stack h="100%" gap={0} style={{ minWidth: 0 }}>
            <Box p="md" bg="gray.0" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
                <Text fw={700} truncate># {currentChannel?.name}</Text>
                <Text size="xs" c="dimmed">
                    {t('chat.messagesCount', { count: messages.length })}
                </Text>
            </Box>

            <ScrollArea flex={1} p="md" viewportRef={viewportRef}>
                <Stack gap="xs">
                    {messages.map((msg) => (
                        <Box key={msg.id} style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}>
                            <Text span fw={700}>{msg.username}: </Text>
                            <Text span>{msg.body}</Text>
                        </Box>
                    ))}
                </Stack>
            </ScrollArea>

            <Box p="md" style={{ borderTop: '1px solid var(--mantine-color-gray-3)' }}>
                <form onSubmit={handleSubmit}>
                    <Group gap="xs" align="flex-start">
                        <TextInput
                            ref={inputRef}
                            flex={1}
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            placeholder={t('chat.newMessagePlaceholder')}
                            aria-label={t('chat.newMessageAria')}
                            disabled={isPending}
                            error={sendError}
                        />
                        <ActionIcon
                            type="submit"
                            size={36}
                            variant="filled"
                            aria-label={t('chat.sendAria')}
                            loading={isPending}
                            disabled={!body.trim() || isPending}
                        >
                            <IconSend size={18} />
                        </ActionIcon>
                    </Group>
                </form>
            </Box>
        </Stack>
    );
};

export default MessagesBox;
