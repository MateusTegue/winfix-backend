import { QueryDeepPartialEntity } from 'typeorm/browser/query-builder/QueryPartialEntity.js';
import { AppDataSource } from '../../database/data-source'
import { ServiceAppointment } from '../../database/entity/ServiceAppointment';


export const ServiceAppointmentRepository = AppDataSource.getRepository(ServiceAppointment).extend({
    updateServiceAppointmentById: async function (id: string, body: QueryDeepPartialEntity<ServiceAppointment>) {
        return await this.update({ id }, body)
    }
})


