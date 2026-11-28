import React, { useEffect, useRef } from 'react';
import { Modal, TextInput, Button, Group, Stack } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useAddChannel, useChannels } from '../../api/chatApi.js';
import useUiStore from '../../store/uiStore.js';

const AddChannelModal = ({ opened, onClose }) => {
    const { data: channels = [] } = useChannels();
    const { mutateAsync: addChannel, isPending } = useAddChannel();
    const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId);
    const inputRef = useRef(null);

    const channelNames = channels.map((ch) => ch.name);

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
        if (opened) {
            form.reset();
            setTimeout(() => inputRef.current?.focus(), 0);
        }
    }, [opened]);

    const handleSubmit = async (values) => {
        try {
            const createdChannel = await addChannel(values.name.trim());
            setCurrentChannelId(createdChannel.id);
            onClose();
        } catch (error) {
            form.setFieldError('name', 'Ошибка сети при создании канала');
        }
    };

    return (
        <Modal opened={opened} onClose={onClose} title="Добавить канал" centered>
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack>
                    <TextInput
                        ref={inputRef}
                        label="Имя канала"
                        aria-label="Имя канала"
                        placeholder="Введите название канала"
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

export default AddChannelModal;
