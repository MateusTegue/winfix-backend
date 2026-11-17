import { paramsId } from "../../schemas";
import ServiceAppointmentService from "../../services/serviceAppointment/getByIdServiceAppointment";
import { Request } from "../../types/custom-handler";


const getByIdServiceAppointment = async (req: Request<{ params: typeof paramsId }>) => {
  const serviceAppointmentService = new ServiceAppointmentService();
  const serviceAppointment = await serviceAppointmentService.getByIdServiceAppointment(req.params.id);
  return { result: { data: serviceAppointment, message: "Get service appointment by id successfully" } };
}

export default { getByIdServiceAppointment };