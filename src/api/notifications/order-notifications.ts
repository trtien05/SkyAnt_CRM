import { fetcher } from "../fetcher-api";


const ORDER_NOTIFICATIONS_API = process.env.NEXT_PUBLIC_NOTIFICATIONS_URL + '/order-notifications';


export const fetchOrderNotifications = async () => {
    return await fetcher(`${ORDER_NOTIFICATIONS_API}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
}