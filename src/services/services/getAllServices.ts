import  Service from "..";
import { Services } from "../../database/entity/services";
import { ServicesRepository } from "../../repository/services/getllServices";


class ServiceService extends Service<Services, typeof ServicesRepository> {
    constructor() {
        super(ServicesRepository)
    }

    public async getAllServices(): Promise<Services[]> {
        const services = await this.repository.getAllServices()
        return services
    }
}

export default ServiceService;