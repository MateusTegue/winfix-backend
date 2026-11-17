import { FastifyPluginCallback } from 'fastify'
import updateServiceAppointmentController from '../../../controllers/serviceAppointment/updateServiceAppointment'
import { updateServiceAppointmentSchema } from '../../../schemas/serviceAppointment/updateSchemas'
import { paramsId } from '../../../schemas'

const router: FastifyPluginCallback = (app, _, done) => {
  app.put('/:id', { schema: { body: updateServiceAppointmentSchema, params: paramsId } }, updateServiceAppointmentController.updateServiceAppointment)
  done()
}

export default router