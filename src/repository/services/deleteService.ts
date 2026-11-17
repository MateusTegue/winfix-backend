import { AppDataSource } from "../../database/data-source";
import { Services } from "../../database/entity/services";
import { status } from "../../utils/models";

export const ServicesRepository = AppDataSource.getRepository(Services).extend({
    deleteServiceById: async function (id: string): Promise<void> {
        const service = await this.findOneBy({ id });   
        if (!service) {
            throw new Error(`Service with id ${id} does not exist`);
        }
        await this.update({ id }, { status: status.INACTIVE });
    },
})


