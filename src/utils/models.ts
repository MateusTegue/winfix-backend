export enum status {
    ACTIVE = "Activo",
    INACTIVE = "Inactivo",
    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
}

export enum role {
    SUPER_ADMIN = "Super Administrador",
    ADMIN = "Administrador",
    USER = "Usuario"
}

export interface authBody {
    email: string;
    password: string;
}

export enum ServiceCategory {
    INTERNET_WIFI = 'INTERNET_WIFI',
    NETWORK_CABLING = 'NETWORK_CABLING',
    TV_COAXIAL = 'TV_COAXIAL',
    DEVICE_CONFIGURATION = 'DEVICE_CONFIGURATION',
    GENERAL_SUPPORT = 'GENERAL_SUPPORT',
}

export enum PricingType {
    FIXED = 'FIXED',
    QUOTE = 'QUOTE',
}
