import ReactDOM from 'react-dom/client';
import { io } from 'socket.io-client';
import init from './init.jsx';
import './index.css';

const app = async () => {
    const socket = io();
    const vdom = await init(socket);
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(vdom);
};

app();
