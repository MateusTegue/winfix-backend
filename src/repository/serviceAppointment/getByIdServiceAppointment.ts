import { AppDataSource } from "../../database/data-source";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";

export const ServiceAppointmentRepository = AppDataSource.getRepository(ServiceAppointment).extend({
  getByIdServiceAppointment(id: string): Promise<ServiceAppointment | null> {
    return this.findOne({ where: { id } });
  }
});