import ServiceAppointmentService from "../../services/serviceAppointment/getAllServiceAppointmentPending";


const getAllServiceAppointments = async () => {
  const serviceAppointmentService = new ServiceAppointmentService();
  const serviceAppointments = await serviceAppointmentService.getAllServiceAppointments();
  return { result: { data: serviceAppointments, message: "Get all pending service appointments successfully" } };
}

export default { getAllServiceAppointments };