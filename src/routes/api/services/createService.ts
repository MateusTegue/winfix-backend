import { FastifyPluginCallback } from "fastify";
import createController from "../../../controllers/services/createService";
import { createServiceSchema } from "../../../schemas/services/createSchemas";

const router: FastifyPluginCallback = (app, _, done) => {
  app.post("/", { schema: { body: createServiceSchema } }, createController.create);
    done();
}

export default router;