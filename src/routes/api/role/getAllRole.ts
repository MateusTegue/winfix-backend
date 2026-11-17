import { FastifyPluginCallback } from 'fastify'
import getAllRoleController from '../../../controllers/role/getAllRole'


const server: FastifyPluginCallback = (app, _, done) => {
    app.get('/', getAllRoleController.getAllRole)
    done()
}

export default server