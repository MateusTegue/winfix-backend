import Service from "../";
import { Role } from "../../database/entity/role";
import { RoleRepository } from "../../repository/role/getAllRole";

class RoleService extends Service<Role, typeof RoleRepository> {
    constructor() {
        super(RoleRepository);
    }
    public async getAll(): Promise<Role[]> {
        const roles = await this.repository.getAllRole()

        return roles
    }
}

export default RoleService;