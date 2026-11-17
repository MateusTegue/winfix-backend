import { paramsId } from "../../schemas";
import { updateServiceSchema } from "../../schemas/services/updateSchemas";
import ServiceService from "../../services/services/updateService";
import { Request } from "../../types/custom-handler";


const updateService = async (req: Request<{ body: typeof updateServiceSchema; params: typeof paramsId }>) => {
  const { id } = req.params
  const data = req.body
  const serviceService = new ServiceService()
  const service = await serviceService.updateService(id, data)
  return { result: { data: service, message: 'Service Updated succesfully' } }
}
export default { updateService }