import { FastifyPluginCallback } from 'fastify'
import updateServiceController from '../../../controllers/services/updateService'
import { updateServiceSchema } from '../../../schemas/services/updateSchemas'
import { paramsId } from '../../../schemas'


const router: FastifyPluginCallback = (app, _, done) => {
  app.put('/:id', { schema: { body: updateServiceSchema, params: paramsId } }, updateServiceController.updateService)
  done()
}

export default router;