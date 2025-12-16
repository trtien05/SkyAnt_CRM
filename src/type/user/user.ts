import { Address } from "../area/address";

export interface User {
    _id: string;
    phone: string;
    fullName: string;
    status: number;
    addressIds: Address[];
    customerCode: string;
    age: number;
    gender: number;
    referralCode?: string;
    image: string;
    birthDate: string;
    createdAt: string;
    customerType: 'individual' | 'business';
}
