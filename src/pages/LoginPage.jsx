import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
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
} from '@mantine/core';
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
        <Container size={420} my={60}>
            <Title ta="center">Войти</Title>

            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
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
            </Paper>
        </Container>
    );
};

export default LoginPage;
