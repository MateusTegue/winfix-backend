import ServicesService from "../../services/services/getAllServices";

const getAllServices = async () => {
  const servicesService = new ServicesService();
  const services = await servicesService.getAllServices();
  return { result: { data: services, message: "Get services successfully" } };
}

export default { getAllServices };