import { FastifyPluginCallback } from 'fastify'
import createController from '../../../controllers/services/getServiceById'

const router: FastifyPluginCallback = (app, _, done) => {
    app.get('/:id', createController.getServiceById)
    done()
}

export default router;