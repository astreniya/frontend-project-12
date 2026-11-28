import React, { useState, useEffect, useRef } from 'react';
import { Stack, Box, Text, ScrollArea, TextInput, ActionIcon, Group } from '@mantine/core';
import { IconSend } from '@tabler/icons-react';
import { useSendMessage } from '../api/chatApi.js';
import useAuthStore from '../store/authStore.js';

const MessagesBox = ({ currentChannel, messages }) => {
    const [body, setBody] = useState('');
    const [sendError, setSendError] = useState(null);
    const username = useAuthStore((state) => state.username);
    const { mutateAsync: sendMessage, isPending } = useSendMessage();

    const inputRef = useRef(null);
    const viewportRef = useRef(null);

    // Ставим фокус в поле ввода при смене канала и после отправки сообщения
    useEffect(() => {
        inputRef.current?.focus();
    }, [currentChannel?.id, isPending]);

    // Автоскролл вниз при появлении новых сообщений или переключении канала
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

        try {
            await sendMessage({
                body: trimmedBody,
                channelId: currentChannel.id,
                username,
            });
            setBody('');
        } catch (error) {
            setSendError('Ошибка сети. Не удалось отправить сообщение.');
        }
    };

    return (
        <Stack h="100%" gap={0} style={{ minWidth: 0 }}>
            {/* Заголовок активного канала */}
            <Box p="md" bg="gray.0" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
                <Text fw={700} truncate># {currentChannel?.name}</Text>
                <Text size="xs" c="dimmed">
                    Сообщений: {messages.length}
                </Text>
            </Box>

            {/* Список сообщений */}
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

            {/* Форма ввода нового сообщения */}
            <Box p="md" style={{ borderTop: '1px solid var(--mantine-color-gray-3)' }}>
                <form onSubmit={handleSubmit}>
                    <Group gap="xs" align="flex-start">
                        <TextInput
                            ref={inputRef}
                            flex={1}
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            placeholder="Введите сообщение..."
                            aria-label="Новое сообщение"
                            disabled={isPending}
                            error={sendError}
                        />
                        <ActionIcon
                            type="submit"
                            size={36}
                            variant="filled"
                            aria-label="Отправить"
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
