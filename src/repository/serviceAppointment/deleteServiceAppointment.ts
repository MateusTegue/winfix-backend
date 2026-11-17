import { AppDataSource } from "../../database/data-source";
import { ServiceAppointment } from "../../database/entity/ServiceAppointment";
import { status } from "../../utils/models";
import { NotFoundError } from "../../helpers/exceptions-errors";


export const ServiceAppointmentRepository = AppDataSource.getRepository(ServiceAppointment).extend({
    deleteServiceAppointmentById: async function (id: string): Promise<void> {
        const serviceAppointment = await this.findOneBy({ id });
        if (!serviceAppointment) {
            throw new NotFoundError(`Service appointment with id ${id} does not exist`);
        }
        await this.update({ id }, { status: status.CANCELLED });
    }
})