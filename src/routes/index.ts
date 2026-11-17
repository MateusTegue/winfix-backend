import { FastifyPluginCallback } from 'fastify'
import formatPayload from '../middlewares/formatPayload'

import authRouter from './api/auth/auth'
import getAllRoleRouter from './api/role/getAllRole'

import createUserRouter from './api/user/createUser'
import getAllUserRouter from './api/user/getAllUser'
import getUserByIdRouter from './api/user/getUserById'
import updateUserRouter from './api/user/updateUser'
import updatePasswordRouter from './api/user/updatePassword'
import deleteAccountRouter from './api/user/deleteAccount'

import createServiceRouter from './api/services/createService'
import getAllServicesRouter from './api/services/getAllServices'
import getServiceByIdRouter from './api/services/getServiceById'
import updateServiceRouter from './api/services/updateService'
import deleteServiceRouter from './api/services/deleteService'

import createServiceAppointmentRouter from './api/serviceAppointment/createServiceAppointment'
import getAllServiceAppointmentPendingRouter from './api/serviceAppointment/getAllServiceAppointmentPending'
import getByIdServiceAppointmentRouter from './api/serviceAppointment/getByIdServiceAppointment'
import getServiceAppointmenByUserRouter from './api/serviceAppointment/getServiceAppointmenByUser'
import getAllServiceAppointmentByDateRouter from './api/serviceAppointment/getAllServiceAppointmentByDate'
import updateServiceAppointmentStatusRouter from './api/serviceAppointment/updateServiceAppointment'
import deleteServiceAppointmentRouter from './api/serviceAppointment/deleteServiceAppointment'


const router: FastifyPluginCallback = (app, _, done) => {
  app.addHook('preSerialization', formatPayload)
  app.get('/', () => { return { result: { data: null, message: 'Welcome to capin-core!' } } })

  app.register(authRouter, { prefix: '/auth' })
  app.register(getAllRoleRouter, { prefix: '/role' })

  app.register(createUserRouter, { prefix: '/user' })
  app.register(getAllUserRouter, { prefix: '/user' })
  app.register(getUserByIdRouter, { prefix: '/user' })
  app.register(updateUserRouter, { prefix: '/user' })
  app.register(updatePasswordRouter, { prefix: '/user' })
  app.register(deleteAccountRouter, { prefix: '/user' })

  app.register(createServiceRouter, { prefix: '/services' })
  app.register(getAllServicesRouter, { prefix: '/services' })
  app.register(getServiceByIdRouter, { prefix: '/services' })
  app.register(updateServiceRouter, { prefix: '/services' })
  app.register(deleteServiceRouter, { prefix: '/services' })

  app.register(createServiceAppointmentRouter, { prefix: '/service-appointment' })
  app.register(getAllServiceAppointmentPendingRouter, { prefix: '/service-appointment/pending' })
  app.register(getByIdServiceAppointmentRouter, { prefix: '/service-appointment' })
  app.register(getServiceAppointmenByUserRouter, { prefix: '/service-appointment/user' })
  app.register(getAllServiceAppointmentByDateRouter, { prefix: '/service-appointment/date' })
  app.register(updateServiceAppointmentStatusRouter, { prefix: '/service-appointment' })
  app.register(deleteServiceAppointmentRouter, { prefix: '/service-appointment' })


  done()
}

export default router
