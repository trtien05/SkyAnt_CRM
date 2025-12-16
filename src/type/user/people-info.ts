import { Address } from "../area/address";

export interface PeopleInfoType {
    _id: string;
    image: string;
    fullName: string;
    phone: string;
    code: string;
    age: number;
    gender: number;
    referralCode?: string;
    birthDate: string;
    addressIds: Address[];
    createdAt: string;
}