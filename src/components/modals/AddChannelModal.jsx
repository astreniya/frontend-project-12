import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import leoProfanity from 'leo-profanity';
import { Modal, TextInput, Button, Group, Stack } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useAddChannel, useChannels } from '../../api/chatApi.js';
import { useUiStore } from '../../store/StoreContext.jsx';

const AddChannelModal = ({ opened, onClose }) => {
    const { t } = useTranslation();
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
                    return t('validation.range3to20');
                }
                const cleaned = leoProfanity.clean(trimmed);
                if (channelNames.includes(trimmed) || channelNames.includes(cleaned)) {
                    return t('validation.unique');
                }
                return null;
            },
        },
    });

    const { reset } = form;

    useEffect(() => {
        if (opened) {
            reset();
            setTimeout(() => inputRef.current?.focus(), 0);
        }
    }, [opened, reset]);

    const handleSubmit = async (values) => {
        const cleanedName = leoProfanity.clean(values.name.trim());
        try {
            const createdChannel = await addChannel(cleanedName);
            setCurrentChannelId(createdChannel.id);
            notifications.show({
                message: t('notifications.channelCreated'),
                color: 'green',
            });
            onClose();
        } catch {
            form.setFieldError('name', t('modals.add.networkError'));
            notifications.show({
                message: t('notifications.networkError'),
                color: 'red',
            });
        }
    };

    return (
        <Modal opened={opened} onClose={onClose} title={t('modals.add.title')} centered>
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack>
                    <TextInput
                        ref={inputRef}
                        label={t('modals.channelName')}
                        aria-label={t('modals.channelName')}
                        placeholder={t('modals.channelNamePlaceholder')}
                        disabled={isPending}
                        {...form.getInputProps('name')}
                    />
                    <Group justify="flex-end">
                        <Button variant="default" onClick={onClose} disabled={isPending}>
                            {t('modals.cancel')}
                        </Button>
                        <Button type="submit" loading={isPending}>
                            {t('modals.submit')}
                        </Button>
                    </Group>
                </Stack>
            </form>
        </Modal>
    );
};

export default AddChannelModal;
