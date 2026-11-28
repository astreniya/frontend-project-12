import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Group, Button, Anchor, Container, Paper } from '@mantine/core';
import useAuthStore from '../store/authStore.js';
import routes from '../routes.js';

const Navbar = () => {
    const { t } = useTranslation();
    const token = useAuthStore((state) => state.token);
    const logout = useAuthStore((state) => state.logout);

    return (
        <Paper shadow="xs" py="sm" withBorder style={{ borderRadius: 0 }}>
            <Container size="xl">
                <Group justify="space-between">
                    <Anchor component={Link} to={routes.pages.chat} fw={700} size="lg" c="dark" underline="never">
                        {t('navbar.brand')}
                    </Anchor>
                    <Button color="red" onClick={() => { throw new Error('Test Sentry error'); }}>
                        Break the world
                    </Button>
                    {token && (
                        <Button onClick={logout}>
                            {t('navbar.logout')}
                        </Button>
                    )}
                </Group>
            </Container>
        </Paper>
    );
};

export default Navbar;
