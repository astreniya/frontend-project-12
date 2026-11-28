import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container, Title, Text, Button, Stack } from '@mantine/core';
import Navbar from '../components/Navbar.jsx';
import routes from '../routes.js';

const NotFoundPage = () => {
    const { t } = useTranslation();

    return (
        <Stack h="100vh" gap={0} bg="gray.1">
            <Navbar />
            <Container size="sm" my="auto" ta="center">
                <Stack align="center">
                    <Title order={1}>{t('notFound.code')}</Title>
                    <Title order={2}>{t('notFound.title')}</Title>
                    <Text c="dimmed">
                        {t('notFound.description')}{' '}
                        <Link to={routes.pages.chat}>{t('notFound.link')}</Link>
                    </Text>
                    <Button component={Link} to={routes.pages.chat} mt="md">
                        {t('notFound.button')}
                    </Button>
                </Stack>
            </Container>
        </Stack>
    );
};

export default NotFoundPage;
