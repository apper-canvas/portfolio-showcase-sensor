import socialLinksData from "@/services/mockData/socialLinks.json";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const socialService = {
  async getAll() {
    await delay(200);
    return [...socialLinksData];
  },

  async getById(id) {
    await delay(150);
    const link = socialLinksData.find((l) => l.Id === parseInt(id));
    if (!link) {
      throw new Error("Social link not found");
    }
    return { ...link };
  },
};

export default socialService;