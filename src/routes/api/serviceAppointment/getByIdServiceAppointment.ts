import { FastifyPluginCallback } from 'fastify'
import getByIdServiceAppointmentController from '../../../controllers/serviceAppointment/getByIdServiceAppointment'

const router: FastifyPluginCallback = (app, _, done) => {
    app.get('/:id', getByIdServiceAppointmentController.getByIdServiceAppointment)
    done()
}

export default router