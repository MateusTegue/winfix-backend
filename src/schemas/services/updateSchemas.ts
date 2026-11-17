import { z } from 'zod'
import { PricingType, ServiceCategory } from '../../utils/models'

export const updateServiceSchema = z.object({
    name: z.string()
        .min(3, "El nombre del servicio es obligatorio")
        .max(120, "El nombre del servicio debe tener máximo 120 caracteres")
        .transform((str) => str.trim().toLowerCase()),

    slug: z.string()
        .min(3, "El slug del servicio es obligatorio")
        .max(140, "El slug del servicio debe tener máximo 140 caracteres")
        .transform((str) => str.trim().toLowerCase()),

    description: z.string()
        .min(10, "La descripción del servicio es obligatoria")
        .max(500, "La descripción del servicio debe tener máximo 500 caracteres")
        .transform((str) => str.trim().toLowerCase()),

    category: z.nativeEnum(ServiceCategory, {
        message: "La categoría del servicio es obligatoria"
    }),

    imageUrl: z.string()
        .max(255, "La URL de la imagen debe tener máximo 255 caracteres")
        .transform((str) => str.trim().toLowerCase())
        .optional(),

    icon: z.string()
        .max(255, "El icono del servicio debe tener máximo 255 caracteres")
        .transform((str) => str.trim().toLowerCase())
        .optional(),

    pricingType: z.nativeEnum(PricingType, {
        message: "El tipo de precio del servicio es obligatorio"
    }),

    price: z.string()
        .regex(/^\d+(\.\d{1,2})?$/, "El precio debe ser un número válido con hasta 2 decimales")
        .transform((str) => str.trim())
        .optional(),

    currency: z.string()
        .max(3, "La moneda del servicio debe tener máximo 3 caracteres")
        .transform((str) => str.trim().toUpperCase())
        .optional(),
})

export type TypeUpdateServiceSchema = z.infer<typeof updateServiceSchema>