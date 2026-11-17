import ServiceAppointmentService from "../../services/serviceAppointment/getAllServiceAppointmentByDate";
import { Request } from "../../types/custom-handler";
import { BadRequestError } from "../../helpers/exceptions-errors";
import { getAuthenticatedUserIdOrResponse } from "../../utils/authenticated-user";

const getServiceAppointmentByDate = async (req: Request) => {
  const authenticatedUser = getAuthenticatedUserIdOrResponse(req.headers.authorization);
  if (typeof authenticatedUser !== "string") {
    return authenticatedUser;
  }

  const query = req.query;
  const date = query && typeof query === "object" && "date" in query ? query.date : undefined;

  if (typeof date !== "string") {
    throw new BadRequestError("The date query parameter is required");
  }
  const serviceAppointmentService = new ServiceAppointmentService();
  const serviceAppointments = await serviceAppointmentService.getServiceAppointmentByDate(date);
  return {result: { data: serviceAppointments, message: "Get service appointments by date successfully",},};
};

export default { getServiceAppointmentByDate };