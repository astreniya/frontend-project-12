import React, { useEffect, useRef } from 'react';
import { Modal, TextInput, Button, Group, Stack } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useRenameChannel, useChannels } from '../../api/chatApi.js';

const RenameChannelModal = ({ opened, onClose, channel }) => {
    const { data: channels = [] } = useChannels();
    const { mutateAsync: renameChannel, isPending } = useRenameChannel();
    const inputRef = useRef(null);

    const channelNames = channels
        .filter((ch) => ch.id !== channel?.id)
        .map((ch) => ch.name);

    const form = useForm({
        initialValues: { name: '' },
        validate: {
            name: (value) => {
                const trimmed = value.trim();
                if (trimmed.length < 3 || trimmed.length > 20) {
                    return 'От 3 до 20 символов';
                }
                if (channelNames.includes(trimmed)) {
                    return 'Должно быть уникальным';
                }
                return null;
            },
        },
    });

    useEffect(() => {
        if (opened && channel) {
            form.setValues({ name: channel.name });
            form.clearErrors();
            setTimeout(() => inputRef.current?.select(), 0);
        }
    }, [opened, channel]);

    const handleSubmit = async (values) => {
        if (!channel) return;
        try {
            await renameChannel({ id: channel.id, name: values.name.trim() });
            onClose();
        } catch (error) {
            form.setFieldError('name', 'Ошибка сети при переименовании канала');
        }
    };

    return (
        <Modal opened={opened} onClose={onClose} title="Переименовать канал" centered>
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack>
                    <TextInput
                        ref={inputRef}
                        label="Имя канала"
                        aria-label="Имя канала"
                        disabled={isPending}
                        {...form.getInputProps('name')}
                    />
                    <Group justify="flex-end">
                        <Button variant="default" onClick={onClose} disabled={isPending}>
                            Отменить
                        </Button>
                        <Button type="submit" loading={isPending}>
                            Отправить
                        </Button>
                    </Group>
                </Stack>
            </form>
        </Modal>
    );
};

export default RenameChannelModal;
