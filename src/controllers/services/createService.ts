import { Request } from "../../types/custom-handler";
import { createServiceSchema } from "../../schemas/services/createSchemas";
import ServiceService from "../../services/services/createService";
import { getAuthenticatedUserIdOrResponse } from "../../utils/authenticated-user";


const create = async (req: Request<{ body: typeof createServiceSchema }>) => {
    const authenticatedUser = getAuthenticatedUserIdOrResponse(req.headers.authorization);
    if (typeof authenticatedUser !== "string") {
        return authenticatedUser;
    }
    const serviceService = new ServiceService();
    const service = await serviceService.createService(req.body, authenticatedUser);
    return { result: { data: service, message: "Service created successfully" } };
};

export default { create };
