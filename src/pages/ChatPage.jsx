import React from 'react';
import { Container, Title, Text, Button, Group } from '@mantine/core';
import useAuthStore from '../store/authStore.js';

const ChatPage = () => {
    const username = useAuthStore((state) => state.username);
    const logout = useAuthStore((state) => state.logout);

    return (
        <Container size="md" py="xl">
            <Group justify="space-between">
                <Title order={1}>Чат</Title>
                <Button variant="outline" onClick={logout}>
                    Выйти ({username})
                </Button>
            </Group>
            <Text mt="md">Здесь скоро появятся каналы и сообщения.</Text>
        </Container>
    );
};

export default ChatPage;
