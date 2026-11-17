import { And, LessThan, MoreThanOrEqual } from "typeorm";
import { AppDataSource } from "../../database/data-source";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";
import { BadRequestError } from "../../helpers/exceptions-errors";

export const ServiceAppointmentRepository = AppDataSource
  .getRepository(ServiceAppointment)
  .extend({
    getServiceAppointmentByDate(date: string): Promise<ServiceAppointment[]> {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new BadRequestError("The date must use the YYYY-MM-DD format");
      }

      const start = new Date(`${date}T00:00:00.000Z`);
      if (
        Number.isNaN(start.getTime()) ||
        start.toISOString().slice(0, 10) !== date
      ) {
        throw new BadRequestError("The date must be valid");
      }

      const end = new Date(start);
      end.setUTCDate(end.getUTCDate() + 1);

      return this.find({
        where: {
          requestedDate: And(
            MoreThanOrEqual(start),
            LessThan(end),
          ),
        },
        order: {
          requestedDate: "ASC",
        },
      });
    },
  });
