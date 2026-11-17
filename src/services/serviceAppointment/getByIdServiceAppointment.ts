import  Service from "..";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";
import { ServiceAppointmentRepository } from "../../repository/serviceAppointment/getByIdServiceAppointment";


class ServiceAppointmentService extends Service<ServiceAppointment, typeof ServiceAppointmentRepository> {
    constructor() {
        super(ServiceAppointmentRepository);
    }

    public async getByIdServiceAppointment(id: string): Promise<ServiceAppointment | null> {
        return await this.repository.getByIdServiceAppointment(id);
    }

}
export default ServiceAppointmentService;
