import { FastifyPluginCallback } from 'fastify'
import getServiceAppointmenByUserController from '../../../controllers/serviceAppointment/getServiceAppointmenByUser'

const router: FastifyPluginCallback = (app, _, done) => {
    app.get('/', getServiceAppointmenByUserController.getServiceAppointmenByUser)
    done()
}

export default router