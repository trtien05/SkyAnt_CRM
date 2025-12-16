import { io, Socket } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_NOTIFICATIONS_URL || 'http://localhost:8081';

// connect to namespace: order-notifications
export const socket: Socket = io(`${SOCKET_URL}/order-notifications`, {
    autoConnect: false,
    transports: ['websocket'],
});

export const connectSocket = () => {
    if (!socket.connected) {
        socket.io.opts.query = { userId: 'admin' }; // send userId in handshake
        socket.connect();
    }
};
