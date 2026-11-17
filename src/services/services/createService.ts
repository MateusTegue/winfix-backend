import Service from '..'
import { Services } from '../../database/entity/services'
import { TypeCreateServiceSchema } from '../../schemas/services/createSchemas'
import { ServicesRepository } from '../../repository/services/createService'

class ServiceService extends Service<Services, typeof ServicesRepository> {
    constructor() {
        super(ServicesRepository)
    }

    public async createService(data: TypeCreateServiceSchema, userId: string): Promise<Services> {
        const service = await this.repository.createService(data, userId)
        return service
    }
}

export default ServiceService