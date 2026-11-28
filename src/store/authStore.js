import { createStore } from 'zustand';
import { persist } from 'zustand/middleware';

const createAuthStore = () => createStore(
    persist(
        (set) => ({
            token: null,
            username: null,
            login: ({ token, username }) => set({ token, username }),
            logout: () => set({ token: null, username: null }),
        }),
        {
            name: 'userId',
        },
    ),
);

export default createAuthStore;
