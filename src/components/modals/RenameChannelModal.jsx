import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import leoProfanity from 'leo-profanity';
import { Modal, TextInput, Button, Group, Stack } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRenameChannel, useChannels } from '../../api/chatApi.js';

const RenameChannelModal = ({ opened, onClose, channel }) => {
    const { t } = useTranslation();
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

    const { setValues, clearErrors } = form;

    useEffect(() => {
        if (opened && channel) {
            setValues({ name: channel.name });
            clearErrors();
            setTimeout(() => inputRef.current?.select(), 0);
        }
    }, [opened, channel, setValues, clearErrors]);

    const handleSubmit = async (values) => {
        if (!channel) return;
        const cleanedName = leoProfanity.clean(values.name.trim());
        try {
            await renameChannel({ id: channel.id, name: cleanedName });
            notifications.show({
                message: t('notifications.channelRenamed'),
                color: 'green',
            });
            onClose();
        } catch {
            form.setFieldError('name', t('modals.rename.networkError'));
            notifications.show({
                message: t('notifications.networkError'),
                color: 'red',
            });
        }
    };

    return (
        <Modal opened={opened} onClose={onClose} title={t('modals.rename.title')} centered>
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack>
                    <TextInput
                        ref={inputRef}
                        label={t('modals.channelName')}
                        aria-label={t('modals.channelName')}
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

export default RenameChannelModal;
