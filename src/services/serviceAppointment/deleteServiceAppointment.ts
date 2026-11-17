import Service from "..";
import { NotFoundError } from "../../helpers/exceptions-errors";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";
import { ServiceAppointmentRepository } from "../../repository/serviceAppointment/deleteServiceAppointment";

class ServiceAppointmentService extends Service<ServiceAppointment, typeof ServiceAppointmentRepository> {
  constructor() {
    super(ServiceAppointmentRepository);
  }

  public async deleteServiceAppointment(id: string): Promise<void> {
    const appointment = await this.repository.findOneBy({ id });

    if (appointment === null) {
      throw new NotFoundError("Service appointment not found");
    }

    await this.repository.deleteServiceAppointmentById(id);
  }
}

export default ServiceAppointmentService;
