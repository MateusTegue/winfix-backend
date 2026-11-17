import ServiceAppointmentService from "../../services/serviceAppointment/getServiceAppointmenByUser";
import { Request } from "../../types/custom-handler";
import { getAuthenticatedUserIdOrResponse } from "../../utils/authenticated-user";


const getServiceAppointmenByUser = async (req: Request) => {
  const authenticatedUser = getAuthenticatedUserIdOrResponse(req.headers.authorization);
  if (typeof authenticatedUser !== "string") {
    return authenticatedUser;
  }

  const serviceAppointmentService = new ServiceAppointmentService();
  const serviceAppointments = await serviceAppointmentService.getServiceAppointmenByUser(authenticatedUser);
  return { result: { data: serviceAppointments, message: "Get service appointments by user successfully" } };
}

export default { getServiceAppointmenByUser };