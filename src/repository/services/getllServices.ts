import { AppDataSource } from '../../database/data-source'
import { Services } from '../../database/entity/services'
import { status } from '../../utils/models'

export const ServicesRepository = AppDataSource.getRepository(Services).extend({
    getAllServices: async function (): Promise<Services[]> {
        const services = await this.find(
                { where: { status: status.ACTIVE }, order: { created_at: 'DESC' } }
        )
        if (services.length === 0) {
            throw new Error('No services found')
        }
        return services
    }
})