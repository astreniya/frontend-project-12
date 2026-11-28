import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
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
import { notifications } from '@mantine/notifications';
import Navbar from '../components/Navbar.jsx';
import { useAuthStore } from '../store/StoreContext.jsx';
import routes from '../routes.js';

const SignupPage = () => {
    const { t } = useTranslation();
    const [registrationFailed, setRegistrationFailed] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const login = useAuthStore((state) => state.login);
    const navigate = useNavigate();
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        if (registrationFailed) {
            inputRef.current?.select();
        }
    }, [registrationFailed]);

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
                    return t('validation.required');
                }
                if (trimmed.length < 3 || trimmed.length > 20) {
                    return t('validation.range3to20');
                }
                return null;
            },
            password: (value) => {
                if (!value) {
                    return t('validation.required');
                }
                if (value.length < 6) {
                    return t('validation.min6');
                }
                return null;
            },
            confirmPassword: (value, values) => {
                if (!value) {
                    return t('validation.required');
                }
                if (value !== values.password) {
                    return t('validation.passwordMatch');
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
                return;
            }
            notifications.show({
                message: t('notifications.networkError'),
                color: 'red',
            });
        }
    };

    return (
        <Stack h="100vh" gap={0} bg="gray.1">
            <Navbar />
            <Container size={420} my="auto" w="100%">
                <Paper withBorder shadow="md" p={30} radius="md">
                    <Title order={2} ta="center" mb="lg">
                        {t('signup.title')}
                    </Title>

                    <form onSubmit={form.onSubmit(handleSubmit)}>
                        <Stack>
                            <TextInput
                                ref={inputRef}
                                label={t('signup.username')}
                                placeholder={t('signup.usernamePlaceholder')}
                                disabled={isSubmitting}
                                {...form.getInputProps('username')}
                                error={form.errors.username || registrationFailed}
                            />

                            <PasswordInput
                                label={t('signup.password')}
                                placeholder={t('signup.passwordPlaceholder')}
                                disabled={isSubmitting}
                                {...form.getInputProps('password')}
                                error={form.errors.password || registrationFailed}
                            />

                            <PasswordInput
                                label={t('signup.confirmPassword')}
                                placeholder={t('signup.confirmPasswordPlaceholder')}
                                disabled={isSubmitting}
                                {...form.getInputProps('confirmPassword')}
                                error={form.errors.confirmPassword || registrationFailed}
                            />

                            {registrationFailed && (
                                <Text c="red" size="sm">
                                    {t('signup.userExists')}
                                </Text>
                            )}

                            <Button type="submit" fullWidth mt="md" loading={isSubmitting}>
                                {t('signup.submit')}
                            </Button>
                        </Stack>
                    </form>
                </Paper>
            </Container>
        </Stack>
    );
};

export default SignupPage;
