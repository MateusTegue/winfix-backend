import { AppDataSource } from "../../database/data-source";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";

export const ServiceAppointmentRepository = AppDataSource.getRepository(ServiceAppointment).extend({
  getServiceAppointmenByUser(userId: string): Promise<ServiceAppointment[]> {
    return this.find({ where: { user: { id: userId } } });
  }
});