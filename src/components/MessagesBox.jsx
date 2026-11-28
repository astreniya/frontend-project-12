import React from 'react';
import { Stack, Box, Text, ScrollArea, TextInput, ActionIcon, Group } from '@mantine/core';
import { IconSend } from '@tabler/icons-react';

const MessagesBox = ({ currentChannel, messages }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Отправку добавим на следующем шаге
    };

    return (
        <Stack h="100%" gap={0}>
            {/* Заголовок активного канала */}
            <Box p="md" bg="gray.0" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
                <Text fw={700}># {currentChannel?.name}</Text>
                <Text size="xs" c="dimmed">
                    Сообщений: {messages.length}
                </Text>
            </Box>

            {/* Список сообщений */}
            <ScrollArea flex={1} p="md">
                <Stack gap="xs">
                    {messages.map((msg) => (
                        <Box key={msg.id}>
                            <Text span fw={700}>{msg.username}: </Text>
                            <Text span>{msg.body}</Text>
                        </Box>
                    ))}
                </Stack>
            </ScrollArea>

            {/* Форма ввода нового сообщения */}
            <Box p="md" style={{ borderTop: '1px solid var(--mantine-color-gray-3)' }}>
                <form onSubmit={handleSubmit}>
                    <Group gap="xs">
                        <TextInput
                            flex={1}
                            placeholder="Введите сообщение..."
                            aria-label="Новое сообщение"
                        />
                        <ActionIcon type="submit" size="lg" variant="filled" aria-label="Отправить">
                            <IconSend size={18} />
                        </ActionIcon>
                    </Group>
                </form>
            </Box>
        </Stack>
    );
};

export default MessagesBox;
