import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Title, Text, Button, Stack } from '@mantine/core';
import Navbar from '../components/Navbar.jsx';
import routes from '../routes.js';

const NotFoundPage = () => (
    <Stack h="100vh" gap={0} bg="gray.1">
        <Navbar />
        <Container size="sm" my="auto" ta="center">
            <Stack align="center">
                <Title order={1}>404</Title>
                <Title order={2}>Страница не найдена</Title>
                <Text c="dimmed">
                    Но вы можете перейти на <Link to={routes.pages.chat}>главную страницу</Link>
                </Text>
                <Button component={Link} to={routes.pages.chat} mt="md">
                    На главную
                </Button>
            </Stack>
        </Container>
    </Stack>
);

export default NotFoundPage;
