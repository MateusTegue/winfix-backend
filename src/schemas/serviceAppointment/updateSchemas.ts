import { z } from "zod";
import { status } from "../../utils/models";

export const updateServiceAppointmentSchema = z
  .object({
    description: z
      .string()
      .min(10, "La descripción debe tener al menos 10 caracteres")
      .max(1000, "La descripción debe tener máximo 1000 caracteres")
      .transform((value) => value.trim())
      .optional(),

    address: z
      .string()
      .min(5, "La dirección es obligatoria")
      .max(255, "La dirección debe tener máximo 255 caracteres")
      .transform((value) => value.trim())
      .optional(),

    requestedDate: z
      .string()
      .datetime({ offset: true, message: "La fecha solicitada debe ser válida" })
      .transform((value) => new Date(value))
      .optional(),

    status: z.nativeEnum(status, {
      message: "El estado de la cita es obligatorio",
    }).optional(),

    adminNotes: z
      .string()
      .max(2000, "Las notas administrativas deben tener máximo 2000 caracteres")
      .transform((value) => value.trim())
      .nullable()
      .optional(),
  })
  .refine(
    (value) => Object.values(value).some((field) => field !== undefined),
    {
      message: "Debe proporcionar al menos un campo para actualizar",
    },
  );

export type TypeUpdateServiceAppointmentSchema = z.infer<typeof updateServiceAppointmentSchema>;
