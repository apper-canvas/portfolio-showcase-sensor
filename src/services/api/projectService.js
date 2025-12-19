import projectsData from "@/services/mockData/projects.json";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const projectService = {
  async getAll() {
    await delay(300);
    return [...projectsData];
  },

  async getById(id) {
    await delay(200);
    const project = projectsData.find((p) => p.Id === parseInt(id));
    if (!project) {
      throw new Error("Project not found");
    }
    return { ...project };
  },

  async getByCategory(category) {
    await delay(250);
    return projectsData.filter((p) => p.category === category).map((p) => ({ ...p }));
  },
};

export default projectService;