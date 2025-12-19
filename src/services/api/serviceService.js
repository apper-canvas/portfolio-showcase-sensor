import servicesData from "@/services/mockData/services.json";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const serviceService = {
  async getAll() {
    await delay(300);
    return [...servicesData];
  },

  async getById(id) {
    await delay(200);
    const service = servicesData.find((s) => s.Id === parseInt(id));
    if (!service) {
      throw new Error("Service not found");
    }
    return { ...service };
  },
};

export default serviceService;