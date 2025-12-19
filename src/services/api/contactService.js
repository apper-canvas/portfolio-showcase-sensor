const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const contactService = {
  async submitContact(formData) {
    await delay(1000);
    
    if (!formData.name || !formData.email || !formData.message) {
      throw new Error("Please fill in all required fields");
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      throw new Error("Please enter a valid email address");
    }
    
    const submission = {
      ...formData,
      Id: Date.now(),
      timestamp: new Date().toISOString(),
    };
    
    console.log("Contact form submitted:", submission);
    
    return {
      success: true,
      message: "Thank you for your message! I'll get back to you soon.",
      data: submission,
    };
  },
};

export default contactService;