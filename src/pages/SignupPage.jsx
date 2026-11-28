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
import Navbar from '../components/Navbar.jsx';
import useAuthStore from '../store/authStore.js';
import routes from '../routes.js';

const SignupPage = () => {
    const [registrationFailed, setRegistrationFailed] = useState(false);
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
            confirmPassword: '',
        },
        validate: {
            username: (value) => {
                const trimmed = value.trim();
                if (!trimmed) {
                    return 'Обязательное поле';
                }
                if (trimmed.length < 3 || trimmed.length > 20) {
                    return 'От 3 до 20 символов';
                }
                return null;
            },
            password: (value) => {
                if (!value) {
                    return 'Обязательное поле';
                }
                if (value.length < 6) {
                    return 'Не менее 6 символов';
                }
                return null;
            },
            confirmPassword: (value, values) => {
                if (!value) {
                    return 'Обязательное поле';
                }
                if (value !== values.password) {
                    return 'Пароли должны совпадать';
                }
                return null;
            },
        },
    });

    const handleSubmit = async (values) => {
        setRegistrationFailed(false);
        setIsSubmitting(true);

        try {
            const response = await axios.post(routes.signupPath(), {
                username: values.username.trim(),
                password: values.password,
            });
            login(response.data);
            navigate(routes.pages.chat);
        } catch (error) {
            setIsSubmitting(false);
            if (error.isAxiosError && error.response?.status === 409) {
                setRegistrationFailed(true);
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
                        Регистрация
                    </Title>

                    <form onSubmit={form.onSubmit(handleSubmit)}>
                        <Stack>
                            <TextInput
                                ref={inputRef}
                                label="Имя пользователя"
                                placeholder="От 3 до 20 символов"
                                disabled={isSubmitting}
                                {...form.getInputProps('username')}
                                error={form.errors.username || registrationFailed}
                            />

                            <PasswordInput
                                label="Пароль"
                                placeholder="Не менее 6 символов"
                                disabled={isSubmitting}
                                {...form.getInputProps('password')}
                                error={form.errors.password || registrationFailed}
                            />

                            <PasswordInput
                                label="Подтвердите пароль"
                                placeholder="Пароли должны совпадать"
                                disabled={isSubmitting}
                                {...form.getInputProps('confirmPassword')}
                                error={form.errors.confirmPassword || registrationFailed}
                            />

                            {registrationFailed && (
                                <Text c="red" size="sm">
                                    Такой пользователь уже существует
                                </Text>
                            )}

                            <Button type="submit" fullWidth mt="md" loading={isSubmitting}>
                                Зарегистрироваться
                            </Button>
                        </Stack>
                    </form>
                </Paper>
            </Container>
        </Stack>
    );
};

export default SignupPage;
