import Service from "..";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";
import { TypeCreateServiceAppointmentSchema } from "../../schemas/serviceAppointment/createSchemas";
import { ServiceAppointmentRepository } from "../../repository/serviceAppointment/createServiceAppointment";

class ServiceAppointmentService extends Service<ServiceAppointment, typeof ServiceAppointmentRepository> {
  constructor() {
    super(ServiceAppointmentRepository);
  }

  public async createServiceAppointment(data: TypeCreateServiceAppointmentSchema, userId: string,): Promise<ServiceAppointment> {
    return this.repository.createServiceAppointment(data, userId, data.serviceId);
  }
}

export default ServiceAppointmentService;
