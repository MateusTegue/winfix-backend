import { paramsId } from "../../schemas";
import { updateServiceAppointmentSchema } from "../../schemas/serviceAppointment/updateSchemas";
import ServiceAppointmentService from "../../services/serviceAppointment/updateServiceAppointment";
import { Request } from "../../types/custom-handler";

const updateServiceAppointment = async (req: Request<{ body: typeof updateServiceAppointmentSchema; params: typeof paramsId }>) => {
    const { id } = req.params
    const data = req.body
    const serviceAppointmentService = new ServiceAppointmentService()
    const serviceAppointment = await serviceAppointmentService.updateServiceAppointment(id, data)
    return { result: { data: serviceAppointment, message: 'Service Appointment Updated succesfully' } }
}
export default { updateServiceAppointment }