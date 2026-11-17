import { QueryDeepPartialEntity } from 'typeorm/browser/query-builder/QueryPartialEntity.js';
import { AppDataSource } from '../../database/data-source'
import { Services } from '../../database/entity/services';

export const ServicesRepository = AppDataSource.getRepository(Services).extend({
    updateServiceById: async function (id: string, body: QueryDeepPartialEntity<Services>) {
        return await this.update({ id }, body)
    }
})