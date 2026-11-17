import RoleService from "../../services/role/getAllRole";



const getAllRole = async () => {
    const roleService = new RoleService();
    const roles = await roleService.getAll();
    return { result: { data: roles, message: "Get roles successfully" } };
}

export default { getAllRole };