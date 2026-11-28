import React from 'react';
import useUiStore from '../../store/uiStore.js';
import AddChannelModal from './AddChannelModal.jsx';
import RenameChannelModal from './RenameChannelModal.jsx';
import RemoveChannelModal from './RemoveChannelModal.jsx';

const ChannelModals = () => {
    const modal = useUiStore((state) => state.modal);
    const closeModal = useUiStore((state) => state.closeModal);

    return (
        <>
            <AddChannelModal
                opened={modal.type === 'adding'}
                onClose={closeModal}
            />
            <RenameChannelModal
                opened={modal.type === 'renaming'}
                onClose={closeModal}
                channel={modal.channel}
            />
            <RemoveChannelModal
                opened={modal.type === 'removing'}
                onClose={closeModal}
                channel={modal.channel}
            />
        </>
    );
};

export default ChannelModals;
