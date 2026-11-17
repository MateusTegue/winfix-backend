import Service from "..";
import { User } from "../../database/entity/user";
import { UserRepository } from "../../repository/user/deleteAccount";
import { NotFoundError } from "../../helpers/exceptions-errors";

class UserService extends Service<User, typeof UserRepository> {
    constructor() {
        super(UserRepository);
    }
    public async deleteAccount(id: string): Promise<void> {
        const user = await this.repository.findOneBy({ id });   
        if (user === null) throw new NotFoundError("User not found");
        await this.repository.deleteAccountById(id);
    }
}

export default UserService;