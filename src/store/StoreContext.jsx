import { createContext, useContext } from 'react';
import { useStore } from 'zustand';

export const StoreContext = createContext(null);

export const useAuthStore = (selector) => {
    const stores = useContext(StoreContext);
    if (!stores) throw new Error('Missing StoreProvider');
    return useStore(stores.authStore, selector);
};

export const useUiStore = (selector) => {
    const stores = useContext(StoreContext);
    if (!stores) throw new Error('Missing StoreProvider');
    return useStore(stores.uiStore, selector);
};
