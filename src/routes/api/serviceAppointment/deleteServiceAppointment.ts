import { FastifyPluginCallback } from "fastify";
import deleteServiceAppointmentController from "../../../controllers/serviceAppointment/deleteServiceAppointment";
import { paramsId } from "../../../schemas";


const router: FastifyPluginCallback = (app, _, done) => {
  app.delete("/:id", { schema: { params: paramsId } }, deleteServiceAppointmentController.deleteServiceAppointment);
  done();
}

export default router;