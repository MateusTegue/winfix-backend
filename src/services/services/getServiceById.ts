import Service from "..";
import { Services } from "../../database/entity/services";
import { ServiceRepository } from "../../repository/services/getServiceById";


class ServiceService extends Service<Services, typeof ServiceRepository> {
    constructor() {
        super(ServiceRepository)
    }

    public async getServiceById(id: string): Promise<Services | null> {
        return await this.repository.getServiceById(id)
    }
}
export default ServiceService;