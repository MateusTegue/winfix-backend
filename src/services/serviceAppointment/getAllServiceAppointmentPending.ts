import  Service from "..";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";
import { ServiceAppointmentRepository } from "../../repository/serviceAppointment/getAllServiceAppointmentPending";
import { NotFoundError } from "../../helpers/exceptions-errors";


class ServiceAppointmentService extends Service<ServiceAppointment, typeof ServiceAppointmentRepository> {
    constructor() {
        super(ServiceAppointmentRepository);
    }

    public async getAllServiceAppointments(): Promise<ServiceAppointment[]> {
        const serviceAppointments = await this.repository.getAllServiceAppointments();
        if (!serviceAppointments) {
            throw new NotFoundError("No service appointments found");
        }
        return serviceAppointments;
    }
}

export default ServiceAppointmentService;