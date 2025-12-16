export interface Address {
    _id: string;
    address: string;
    lat: number;
    lng: number;
    typeUser: "customer" | "staff" | string;
    idUser: string;
    isDefaultAddress: boolean;
    typeAddressWork: "house" | "office" | "other" | string;
    noteAddress: string | null;
    isDelete: boolean;
    createdAt: string;
    updatedAt: string;
}