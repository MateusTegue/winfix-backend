import { AppDataSource } from "../../database/data-source";
import { Role } from "../../database/entity/role";
import { NotFoundError } from "../../helpers/exceptions-errors";



export const RoleRepository = AppDataSource.getRepository(Role).extend({

    getAllRole: async function (): Promise<Role[]> {
        const roles = await this.find()
        if (roles.length === 0) {
            throw new NotFoundError('No roles found')
        }
        return roles
    }
})