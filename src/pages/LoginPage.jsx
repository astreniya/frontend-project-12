import React from 'react';
import { useForm } from '@mantine/form';
import {
    TextInput,
    PasswordInput,
    Button,
    Paper,
    Title,
    Container,
    Stack,
} from '@mantine/core';

const LoginPage = () => {
    const form = useForm({
        initialValues: {
            username: '',
            password: '',
        },
    });

    const handleSubmit = (values) => {
        // Логику отправки запроса добавим на следующем шаге
        console.log('Form values:', values);
    };

    return (
        <Container size={420} my={60}>
            <Title ta="center">Войти</Title>

            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <TextInput
                            label="Ваш ник"
                            placeholder="Введите имя пользователя"
                            required
                            {...form.getInputProps('username')}
                        />

                        <PasswordInput
                            label="Пароль"
                            placeholder="Введите пароль"
                            required
                            {...form.getInputProps('password')}
                        />

                        <Button type="submit" fullWidth mt="md">
                            Войти
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
};

export default LoginPage;
