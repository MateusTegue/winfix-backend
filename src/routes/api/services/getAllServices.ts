import { FastifyPluginCallback } from 'fastify'
import createController from '../../../controllers/services/getAllServices'

const router: FastifyPluginCallback = (app, _, done) => {
    app.get('/', createController.getAllServices)
    done()
}

export default router;