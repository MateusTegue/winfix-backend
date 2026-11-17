import { FastifyPluginCallback } from "fastify";
import getServiceAppointmentByDateController from "../../../controllers/serviceAppointment/getAllServiceAppointmentByDate";

const router: FastifyPluginCallback = (app, _, done) => {
  app.get("/", getServiceAppointmentByDateController.getServiceAppointmentByDate);
  done();
};

export default router;
