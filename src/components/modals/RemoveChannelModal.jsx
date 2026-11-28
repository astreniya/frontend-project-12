import React, { useState } from 'react';
import { Modal, Text, Button, Group, Stack } from '@mantine/core';
import { useRemoveChannel } from '../../api/chatApi.js';

const RemoveChannelModal = ({ opened, onClose, channel }) => {
    const { mutateAsync: removeChannel, isPending } = useRemoveChannel();
    const [error, setError] = useState(null);

    const handleRemove = async () => {
        if (!channel) return;
        setError(null);
        try {
            await removeChannel(channel.id);
            onClose();
        } catch (err) {
            setError('Ошибка сети при удалении канала');
        }
    };

    return (
        <Modal opened={opened} onClose={onClose} title="Удалить канал" centered>
            <Stack>
                <Text>Уверены?</Text>
                {error && <Text c="red" size="sm">{error}</Text>}
                <Group justify="flex-end">
                    <Button variant="default" onClick={onClose} disabled={isPending}>
                        Отменить
                    </Button>
                    <Button color="red" onClick={handleRemove} loading={isPending}>
                        Удалить
                    </Button>
                </Group>
            </Stack>
        </Modal>
    );
};

export default RemoveChannelModal;
