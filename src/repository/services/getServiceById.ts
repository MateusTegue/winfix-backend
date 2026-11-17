import { AppDataSource } from "../../database/data-source";
import { Services } from "../../database/entity/services";


export const ServiceRepository = AppDataSource.getRepository(Services).extend({
  getServiceById(id: string): Promise<Services | null> {
    return this.findOne({ where: { id } });
  },
});











