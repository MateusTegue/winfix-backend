import { z } from "zod";

export const createServiceAppointmentSchema = z.object({
  userId: z.string().uuid("El ID del usuario debe ser un UUID válido"),

  serviceId: z.string().uuid("El ID del servicio debe ser un UUID válido"),

  description: z
    .string()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(1000, "La descripción debe tener máximo 1000 caracteres")
    .transform((value) => value.trim()),

  address: z
    .string()
    .min(5, "La dirección es obligatoria")
    .max(255, "La dirección debe tener máximo 255 caracteres")
    .transform((value) => value.trim()),

  requestedDate: z
    .string()
    .datetime({ offset: true, message: "La fecha solicitada debe ser válida" })
    .transform((value) => new Date(value)),
});


export type TypeCreateServiceAppointmentSchema = z.infer<typeof createServiceAppointmentSchema>;
