import React from 'react';
import { Stack, Group, Text, Button, ActionIcon, ScrollArea } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import useUiStore from '../store/uiStore.js';

const ChannelsList = ({ channels }) => {
    const currentChannelId = useUiStore((state) => state.currentChannelId);
    const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId);

    return (
        <Stack h="100%" p="md" bg="gray.0" style={{ borderRight: '1px solid var(--mantine-color-gray-3)' }}>
            <Group justify="space-between" px="xs">
                <Text fw={700} size="sm">Каналы</Text>
                <ActionIcon variant="outline" size="sm" aria-label="Добавить канал">
                    <IconPlus size={14} />
                </ActionIcon>
            </Group>

            <ScrollArea flex={1}>
                <Stack gap={4}>
                    {channels.map((channel) => {
                        const isActive = channel.id === currentChannelId;
                        return (
                            <Button
                                key={channel.id}
                                variant={isActive ? 'filled' : 'subtle'}
                                color={isActive ? 'gray' : 'dark'}
                                justify="flex-start"
                                fullWidth
                                onClick={() => setCurrentChannelId(channel.id)}
                            >
                                # {channel.name}
                            </Button>
                        );
                    })}
                </Stack>
            </ScrollArea>
        </Stack>
    );
};

export default ChannelsList;
