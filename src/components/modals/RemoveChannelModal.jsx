import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Text, Button, Group, Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useRemoveChannel } from '../../api/chatApi.js';

const RemoveChannelModal = ({ opened, onClose, channel }) => {
    const { t } = useTranslation();
    const { mutateAsync: removeChannel, isPending } = useRemoveChannel();
    const [error, setError] = useState(null);

    const handleRemove = async () => {
        if (!channel) return;
        setError(null);
        try {
            await removeChannel(channel.id);
            notifications.show({
                message: t('notifications.channelRemoved'),
                color: 'green',
            });
            onClose();
        } catch (err) {
            setError(t('modals.remove.networkError'));
            notifications.show({
                message: t('notifications.networkError'),
                color: 'red',
            });
        }
    };

    return (
        <Modal opened={opened} onClose={onClose} title={t('modals.remove.title')} centered>
            <Stack>
                <Text>{t('modals.remove.body')}</Text>
                {error && <Text c="red" size="sm">{error}</Text>}
                <Group justify="flex-end">
                    <Button variant="default" onClick={onClose} disabled={isPending}>
                        {t('modals.cancel')}
                    </Button>
                    <Button color="red" onClick={handleRemove} loading={isPending}>
                        {t('modals.confirmRemove')}
                    </Button>
                </Group>
            </Stack>
        </Modal>
    );
};

export default RemoveChannelModal;
