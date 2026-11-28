import { useTranslation } from 'react-i18next';
import { Stack, Group, Text, Button, ScrollArea, Menu } from '@mantine/core';
import { IconChevronDown, IconTrash, IconEdit } from '@tabler/icons-react';
import { useUiStore } from '../store/StoreContext.jsx';

const ChannelsList = ({ channels }) => {
    const { t } = useTranslation();
    const currentChannelId = useUiStore((state) => state.currentChannelId);
    const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId);
    const openModal = useUiStore((state) => state.openModal);

    return (
        <Stack h="100%" p="md" bg="gray.0" style={{ borderRight: '1px solid var(--mantine-color-gray-3)' }}>
            <Group justify="space-between" px="xs">
                <Text fw={700} size="sm">{t('chat.channels')}</Text>
                <Button
                    variant="outline"
                    size="compact-xs"
                    onClick={() => openModal('adding')}
                >
                    {t('chat.addChannel')}
                </Button>
            </Group>

            <ScrollArea flex={1}>
                <Stack gap={4}>
                    {channels.map((channel) => {
                        const isActive = channel.id === currentChannelId;
                        const variant = isActive ? 'filled' : 'subtle';
                        const color = isActive ? 'gray' : 'dark';

                        if (!channel.removable) {
                            return (
                                <Button
                                    key={channel.id}
                                    variant={variant}
                                    color={color}
                                    justify="flex-start"
                                    fullWidth
                                    onClick={() => setCurrentChannelId(channel.id)}
                                    styles={{ label: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }}
                                >
                                    <span>#</span>
                                    {' '}
                                    <span>{channel.name}</span>
                                </Button>
                            );
                        }

                        return (
                            <Button.Group key={channel.id} w="100%">
                                <Button
                                    variant={variant}
                                    color={color}
                                    justify="flex-start"
                                    flex={1}
                                    style={{ overflow: 'hidden' }}
                                    onClick={() => setCurrentChannelId(channel.id)}
                                    styles={{ label: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }}
                                >
                                    <span>#</span>
                                    {' '}
                                    <span>{channel.name}</span>
                                </Button>

                                <Menu position="bottom-end" withinPortal>
                                    <Menu.Target>
                                        <Button
                                            variant={variant}
                                            color={color}
                                            px="xs"
                                            aria-label={t('chat.channelMenu')}
                                        >
                                            <IconChevronDown size={14} />
                                        </Button>
                                    </Menu.Target>

                                    <Menu.Dropdown>
                                        <Menu.Item
                                            color="red"
                                            leftSection={<IconTrash size={14} />}
                                            onClick={() => openModal('removing', channel)}
                                        >
                                            {t('chat.remove')}
                                        </Menu.Item>
                                        <Menu.Item
                                            leftSection={<IconEdit size={14} />}
                                            onClick={() => openModal('renaming', channel)}
                                        >
                                            {t('chat.rename')}
                                        </Menu.Item>
                                    </Menu.Dropdown>
                                </Menu>
                            </Button.Group>
                        );
                    })}
                </Stack>
            </ScrollArea>
        </Stack>
    );
};

export default ChannelsList;
