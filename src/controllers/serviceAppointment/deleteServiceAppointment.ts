import { paramsId } from "../../schemas";
import ServiceAppointmentService from "../../services/serviceAppointment/deleteServiceAppointment";
import { Request } from "../../types/custom-handler";

const deleteServiceAppointment = async (req: Request<{ params: typeof paramsId }>) => {
  const serviceAppointmentService = new ServiceAppointmentService();
  await serviceAppointmentService.deleteServiceAppointment(req.params.id);
  return { result: { message: "Service Appointment deleted successfully" } };
}

export default { deleteServiceAppointment };