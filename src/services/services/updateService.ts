import Service from "..";
import { Services } from "../../database/entity/services";
import { ServicesRepository } from "../../repository/services/updateService";
import { NotFoundError } from "../../helpers/exceptions-errors";

class ServiceService extends Service<Services, typeof ServicesRepository> {
    constructor() {
        super(ServicesRepository);
    }

    public async updateService(id: string, data: Partial<Services>): Promise<Services> {
        await this.repository.updateServiceById(id, data);
        const updatedService = await this.repository.findOneBy({ id }); 

        if (updatedService === null) throw new NotFoundError('Service not found');
        return updatedService;
    }   
}

export default ServiceService;
