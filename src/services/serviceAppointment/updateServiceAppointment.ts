import Service from "..";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";
import { ServiceAppointmentRepository } from "../../repository/serviceAppointment/updateServiceAppointment";
import { NotFoundError } from "../../helpers/exceptions-errors";


class ServiceAppointmentService extends Service<ServiceAppointment, typeof ServiceAppointmentRepository> {
    constructor() {
        super(ServiceAppointmentRepository);
    }

    public async updateServiceAppointment(id: string, data: Partial<ServiceAppointment>): Promise<ServiceAppointment> {
        await this.repository.updateServiceAppointmentById(id, data);
        const updatedServiceAppointment = await this.repository.findOneBy({ id });
        if (updatedServiceAppointment === null) throw new NotFoundError('Service Appointment not found');
        return updatedServiceAppointment;
    }
}

export default ServiceAppointmentService;
