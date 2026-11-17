import { DeepPartial } from 'typeorm';
import { AppDataSource } from '../../database/data-source'
import { ServiceAppointment } from '../../database/entity/ServiceAppointment';
import { User } from '../../database/entity/user';
import { Services } from '../../database/entity/services';
import { ServerError } from '../../helpers/exceptions-errors';

export const ServiceAppointmentRepository = AppDataSource.getRepository(ServiceAppointment).extend({
    async createServiceAppointment(body: DeepPartial<ServiceAppointment>, userId: string, serviceId: string) {
        try {
            const user = await AppDataSource.getRepository(User).findOneBy({ id: userId })
            if (!user) {
                throw new Error(`Usuario con id ${userId} no existe`)
            }

            const service = await AppDataSource.getRepository(Services).findOneBy({ id: serviceId })
            if (!service) {
                throw new Error(`Servicio con id ${serviceId} no existe`)
            }

            const serviceAppointment = this.create({
                ...body,
                user: user,
                service: service,
            })
            return await this.save(serviceAppointment);
        }
        catch (error) {
            throw new ServerError('Error al crear la cita de servicio', { cause: error })
        }
    }
});