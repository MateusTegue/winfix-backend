import { FastifyPluginCallback } from "fastify";
import deleteServiceController from "../../../controllers/services/deleteService";
import { paramsId } from "../../../schemas";


const router: FastifyPluginCallback = (app, _, done) => {
  app.delete("/:id", { schema: { params: paramsId } }, deleteServiceController.deleteService);
  done();
}

export default router;