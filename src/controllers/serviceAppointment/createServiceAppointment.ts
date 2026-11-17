import { Request } from "../../types/custom-handler";
import { createServiceAppointmentSchema } from "../../schemas/serviceAppointment/createSchemas";
import ServiceAppointmentService from "../../services/serviceAppointment/createServiceAppointment";
import { getAuthenticatedUserIdOrResponse } from "../../utils/authenticated-user";


const create = async (req: Request<{ body: typeof createServiceAppointmentSchema }>) => {
    const authenticatedUser = getAuthenticatedUserIdOrResponse(req.headers.authorization);
    if (typeof authenticatedUser !== "string") {
        return authenticatedUser;
    }
    const serviceAppointmentService = new ServiceAppointmentService();
    const serviceAppointment = await serviceAppointmentService.createServiceAppointment(req.body, authenticatedUser);
    return { result: { data: serviceAppointment, message: "Service Appointment created successfully" } };
}


export default { create };