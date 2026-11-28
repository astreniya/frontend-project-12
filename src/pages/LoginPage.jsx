import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useForm } from '@mantine/form';
import {
    TextInput,
    PasswordInput,
    Button,
    Paper,
    Title,
    Container,
    Stack,
    Text,
    Anchor,
    Divider,
} from '@mantine/core';
import Navbar from '../components/Navbar.jsx';
import useAuthStore from '../store/authStore.js';
import routes from '../routes.js';

const LoginPage = () => {
    const [authFailed, setAuthFailed] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const login = useAuthStore((state) => state.login);
    const navigate = useNavigate();
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const form = useForm({
        initialValues: {
            username: '',
            password: '',
        },
    });

    const handleSubmit = async (values) => {
        setAuthFailed(false);
        setIsSubmitting(true);

        try {
            const response = await axios.post(routes.loginPath(), values);
            login(response.data);
            navigate(routes.pages.chat);
        } catch (error) {
            setIsSubmitting(false);
            if (error.isAxiosError && error.response?.status === 401) {
                setAuthFailed(true);
                inputRef.current?.select();
                return;
            }
            throw error;
        }
    };

    return (
        <Stack h="100vh" gap={0} bg="gray.1">
            <Navbar />
            <Container size={420} my="auto" w="100%">
                <Paper withBorder shadow="md" p={30} radius="md">
                    <Title order={2} ta="center" mb="lg">
                        Войти
                    </Title>

                    <form onSubmit={form.onSubmit(handleSubmit)}>
                        <Stack>
                            <TextInput
                                ref={inputRef}
                                label="Ваш ник"
                                placeholder="Введите имя пользователя"
                                required
                                error={authFailed}
                                disabled={isSubmitting}
                                {...form.getInputProps('username')}
                            />

                            <PasswordInput
                                label="Пароль"
                                placeholder="Введите пароль"
                                required
                                error={authFailed}
                                disabled={isSubmitting}
                                {...form.getInputProps('password')}
                            />

                            {authFailed && (
                                <Text c="red" size="sm">
                                    Неверные имя пользователя или пароль
                                </Text>
                            )}

                            <Button type="submit" fullWidth mt="md" loading={isSubmitting}>
                                Войти
                            </Button>
                        </Stack>
                    </form>

                    <Divider my="lg" />

                    <Text ta="center" size="sm">
                        Нет аккаунта?{' '}
                        <Anchor component={Link} to={routes.pages.signup}>
                            Регистрация
                        </Anchor>
                    </Text>
                </Paper>
            </Container>
        </Stack>
    );
};

export default LoginPage;
