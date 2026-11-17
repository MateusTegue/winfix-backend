import  Service from "..";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";
import { ServiceAppointmentRepository } from "../../repository/serviceAppointment/getServiceAppointmenByUser";


class ServiceAppointmentService extends Service<ServiceAppointment, typeof ServiceAppointmentRepository> {
    constructor() {
        super(ServiceAppointmentRepository);
    }
    public async getServiceAppointmenByUser(userId: string): Promise<ServiceAppointment[]> {
        return await this.repository.getServiceAppointmenByUser(userId);
    }
}

export default ServiceAppointmentService;