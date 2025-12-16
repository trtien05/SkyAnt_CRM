import { OptionalService } from "../services/optional";

export interface CreateInvoice {
    serviceId: string;
    optionalService: OptionalService[];
    promotions: string[];
    paymentMethod: string;
}