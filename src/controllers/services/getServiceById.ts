import { paramsId } from "../../schemas";
import ServiceService from "../../services/services/getServiceById";
import { Request } from "../../types/custom-handler";


const getServiceById = async (req: Request<{ params: typeof paramsId }>) => {
  const serviceId = req.params.id;
  const serviceService = new ServiceService();
  const service = await serviceService.getServiceById(serviceId);
  return { result: { data: service, message: 'Get service succesfully' } };
}

export default { getServiceById };