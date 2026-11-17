import  Service from "..";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";
import { ServiceAppointmentRepository } from "../../repository/serviceAppointment/getAllServiceAppointmentByDate";


class ServiceAppointmentService extends Service<ServiceAppointment, typeof ServiceAppointmentRepository> {
    constructor() {
        super(ServiceAppointmentRepository);
    }
    public async getServiceAppointmentByDate(date: string): Promise<ServiceAppointment[]> {
        return await this.repository.getServiceAppointmentByDate(date);
    }
}

export default ServiceAppointmentService;