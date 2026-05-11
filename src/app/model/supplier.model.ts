import { Ubigeo } from './ubigeo.model';

export interface Supplier {
    supplierId?: number;
    ubigeo: Ubigeo;
    companyName: string;
    ruc: string;
    phone: string;
    email: string;
    address: string;
    status: string;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string | null;
    restoredAt?: string | null;
}
