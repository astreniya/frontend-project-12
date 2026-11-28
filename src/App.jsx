import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ChatPage from './pages/ChatPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import useAuthStore from './store/authStore.js';
import routes from './routes.js';

const PrivateRoute = ({ children }) => {
    const token = useAuthStore((state) => state.token);
    return token ? children : <Navigate to={routes.pages.login} replace />;
};

const App = () => (
    <BrowserRouter>
        <Routes>
            <Route
                path={routes.pages.chat}
                element={(
                    <PrivateRoute>
                        <ChatPage />
                    </PrivateRoute>
                )}
            />
            <Route path={routes.pages.login} element={<LoginPage />} />
            <Route path={routes.pages.signup} element={<SignupPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    </BrowserRouter>
);

export default App;
