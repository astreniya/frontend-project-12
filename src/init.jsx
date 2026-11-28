import React from 'react';
import App from './App.jsx';

// Функция обязательно должна быть асинхронной (async),
// так как позже внутри появится инициализация i18next
const init = async (socket) => {
    // Здесь позже будет настройка i18next, Redux/Zustand и подписка на сокет
    return <App />;
};

export default init;
