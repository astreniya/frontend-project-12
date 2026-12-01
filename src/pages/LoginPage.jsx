import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import * as yup from 'yup';
import { useForm } from '@mantine/form';
import { yupResolver } from 'mantine-form-yup-resolver';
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
import { notifications } from '@mantine/notifications';
import Navbar from '../components/Navbar.jsx';
import { useAuthStore } from '../store/StoreContext.jsx';
import routes from '../routes.js';

const LoginPage = () => {
    const { t } = useTranslation();
    const [authFailed, setAuthFailed] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const login = useAuthStore((state) => state.login);
    const navigate = useNavigate();
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        if (authFailed) {
            inputRef.current?.select();
        }
    }, [authFailed]);

    const validationSchema = yup.object().shape({
        username: yup
            .string()
            .trim()
            .required(t('validation.required')),
        password: yup
            .string()
            .required(t('validation.required')),
    });

    const form = useForm({
        initialValues: {
            username: '',
            password: '',
        },
        validate: yupResolver(validationSchema),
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
                        {t('login.title')}
                    </Title>

                    <form onSubmit={form.onSubmit(handleSubmit)}>
                        <Stack>
                            <TextInput
                                ref={inputRef}
                                label={t('login.username')}
                                placeholder={t('login.usernamePlaceholder')}
                                disabled={isSubmitting}
                                {...form.getInputProps('username')}
                                error={form.errors.username || authFailed}
                            />

                            <PasswordInput
                                label={t('login.password')}
                                placeholder={t('login.passwordPlaceholder')}
                                disabled={isSubmitting}
                                {...form.getInputProps('password')}
                                error={form.errors.password || authFailed}
                            />

                            {authFailed && (
                                <Text c="red" size="sm">
                                    {t('login.authFailed')}
                                </Text>
                            )}

                            <Button type="submit" fullWidth mt="md" loading={isSubmitting}>
                                {t('login.submit')}
                            </Button>
                        </Stack>
                    </form>

                    <Divider my="lg" />

                    <Text ta="center" size="sm">
                        {t('login.noAccount')}{' '}
                        <Anchor component={Link} to={routes.pages.signup}>
                            {t('login.signupLink')}
                        </Anchor>
                    </Text>
                </Paper>
            </Container>
        </Stack>
    );
};

export default LoginPage;
