import { AppDataSource } from "../../database/data-source";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";
import { status } from "../../utils/models";
import { NotFoundError } from "../../helpers/exceptions-errors";


export const ServiceAppointmentRepository = AppDataSource.getRepository(ServiceAppointment).extend({
    getAllServiceAppointments: async function (): Promise<ServiceAppointment[]> {
        const serviceAppointments = await this.find(
            {
                where: { status: status.PENDING },
                order: { created_at: 'DESC' },
            }
        )
        if (serviceAppointments.length === 0) {
            throw new NotFoundError('No service appointments found')
        }
        return serviceAppointments
    }
})