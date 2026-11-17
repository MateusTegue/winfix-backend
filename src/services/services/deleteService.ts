import Service from "..";
import { Services } from "../../database/entity/services";
import { ServicesRepository } from "../../repository/services/deleteService";
import { NotFoundError } from "../../helpers/exceptions-errors";


class ServiceService extends Service<Services, typeof ServicesRepository> {
    constructor() {
        super(ServicesRepository);
    }

    public async deleteService(id: string): Promise<void> {
        const service = await this.repository.findOneBy({ id });   
        if (service === null) throw new NotFoundError("Service not found");
        await this.repository.deleteServiceById(id);
    }
}

export default ServiceService;