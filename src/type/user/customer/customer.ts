import { User } from "../user";

export interface Customer {
    _id: string;
    joinedAt: string;
    status: number;
    rank: string;
    totalPoints: number;
    code: string;
    referralCode: string;
    userId: User;
}