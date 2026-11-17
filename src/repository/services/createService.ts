import { DeepPartial } from 'typeorm';
import { AppDataSource } from '../../database/data-source'
import { Services } from '../../database/entity/services';
import { User } from '../../database/entity/user';
import { ConflictError, ServerError } from '../../helpers/exceptions-errors';

export const ServicesRepository = AppDataSource.getRepository(Services).extend({
    async createService(body: DeepPartial<Services>, userId: string) {
        try {
            const user = await AppDataSource.getRepository(User).findOneBy({ id: userId })
            if (!user) {
                throw new Error(`Usuario con id ${userId} no existe`)
            }
            const existing = await this.findOne({
                where: [{ slug: body.slug }],
            });
            if (existing) {
                throw new ConflictError(`El servicio con slug ${body.slug} ya existe`, { slug: body.slug })
            }
            const service = this.create({
                ...body,
                createdBy: user,
            })
            return await this.save(service);
        } catch (error) {
            throw new ServerError('Error al crear el servicio', { cause: error })
        }
    }
});