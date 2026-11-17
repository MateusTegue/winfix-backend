import { FastifyPluginCallback } from "fastify";
import createController from "../../../controllers/serviceAppointment/createServiceAppointment";
import { createServiceAppointmentSchema } from "../../../schemas/serviceAppointment/createSchemas";

const router: FastifyPluginCallback = (app, _, done) => {
  app.post("/", { schema: { body: createServiceAppointmentSchema } }, createController.create);
  done();
}

export default router;




