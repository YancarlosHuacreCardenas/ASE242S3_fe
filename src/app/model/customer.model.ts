import { Ubigeo } from './ubigeo.model';

export interface Customer {
    idCustomer?: number;
    ubigeo: Ubigeo;
    customerType: string;
    customerNumber: string;
    customerName: string;
    customerLastname: string;
    phone: string;
    email: string;
    address: string;
    status: string;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string | null;
    restoredAt?: string | null;
}