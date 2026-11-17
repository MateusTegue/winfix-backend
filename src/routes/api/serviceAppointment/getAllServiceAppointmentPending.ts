import { FastifyPluginCallback } from 'fastify'
import getAllServiceAppointmentPendingController from '../../../controllers/serviceAppointment/getAllServiceAppointmentPending'

const router: FastifyPluginCallback = (app, _, done) => {
    app.get('/', getAllServiceAppointmentPendingController.getAllServiceAppointments)
    done()
}

export default router