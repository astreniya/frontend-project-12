import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Title, Text, Button, Stack } from '@mantine/core';

const NotFoundPage = () => (
    <Container size="sm" py={80} ta="center">
        <Stack align="center">
            <Title order={1}>404</Title>
            <Title order={2}>Страница не найдена</Title>
            <Text c="dimmed">
                Но вы можете перейти на <Link to="/">главную страницу</Link>
            </Text>
            <Button component={Link} to="/" mt="md">
                На главную
            </Button>
        </Stack>
    </Container>
);

export default NotFoundPage;
