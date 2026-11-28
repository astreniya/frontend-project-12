import { createStore } from 'zustand';

const defaultChannelId = '1';

const createUiStore = () => createStore((set) => ({
    currentChannelId: defaultChannelId,
    setCurrentChannelId: (id) => set({ currentChannelId: id }),
    resetCurrentChannelId: () => set({ currentChannelId: defaultChannelId }),

    modal: {
        type: null,
        channel: null,
    },
    openModal: (type, channel = null) => set({ modal: { type, channel } }),
    closeModal: () => set({ modal: { type: null, channel: null } }),
}));

export default createUiStore;
