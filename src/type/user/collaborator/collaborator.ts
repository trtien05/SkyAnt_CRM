import { ServiceCategory } from "@/type/services/service-category";
import { User } from "../user";
import { Group } from "./group";

export interface Collaborator {
    _id: string;
    code: string;
    activeAt: string;
    trainingAt: string;
    commissionRate: number;
    areas: { ward: string; city: string; code: string }[];
    userId: User;
    group: Group;
    serviceType: ServiceCategory[];
    status: string;
    joinedAt: string;
    rejectReason: string;
    identifyFrontSide: string;
    identifyBackSide: string;
    criminalRecord?: string;
    accountBalance: number;
}


export interface CollaboratorFormData {
    fullName: string;
    age: number;
    gender: number;
    address: string;
    phone: string;
    password: string;
    confirmPassword: string;
    referralCode: string;
    areas: string[];
    services: string[];
}

