import { create } from 'zustand';

const defaultChannelId = '1';

const useUiStore = create((set) => ({
    currentChannelId: defaultChannelId,
    setCurrentChannelId: (id) => set({ currentChannelId: id }),
    resetCurrentChannelId: () => set({ currentChannelId: defaultChannelId }),

    modal: {
        type: null, // 'adding' | 'removing' | 'renaming' | null
        channel: null,
    },
    openModal: (type, channel = null) => set({ modal: { type, channel } }),
    closeModal: () => set({ modal: { type: null, channel: null } }),
}));

export default useUiStore;
