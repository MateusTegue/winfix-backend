import { paramsId } from "../../schemas";
import ServiceService from "../../services/services/deleteService";
import { Request } from "../../types/custom-handler";

const deleteService = async (req: Request<{ params: typeof paramsId }>) => {
  const serviceService = new ServiceService();
  await serviceService.deleteService(req.params.id);
  return { result: { message: "Service deleted successfully" } };
}

export default { deleteService };