import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";
import Badge from "@/components/atoms/Badge";

const About = () => {
  const skills = [
    "React & Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "UI/UX Design",
    "REST APIs",
    "GraphQL",
    "MongoDB",
    "PostgreSQL",
    "Docker",
    "AWS",
    "Git",
  ];

  const expertise = [
    {
      icon: "Code2",
      title: "Full-Stack Development",
      description: "Building end-to-end solutions from database to user interface",
    },
    {
      icon: "Palette",
      title: "Design Systems",
      description: "Creating cohesive, scalable design languages",
    },
    {
      icon: "Zap",
      title: "Performance",
      description: "Optimizing applications for speed and efficiency",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 text-primary font-medium text-sm border border-blue-200 mb-4">
            Get to Know Me
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-secondary mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-blue-600/20 rounded-[2rem] transform -rotate-3"></div>
              <div className="relative bg-gradient-to-br from-primary to-blue-600 rounded-[2rem] shadow-2xl shadow-blue-500/30 overflow-hidden h-[500px]">
                <img
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80"
                  alt="Working"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-secondary">
              Passionate about creating digital experiences
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              With over 5 years of experience in web and mobile development, I specialize in creating beautiful, functional applications that solve real-world problems. My journey started with a curiosity for how things work and evolved into a passion for building digital products.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              I believe in clean code, thoughtful design, and continuous learning. When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
            </p>

            <div className="space-y-4">
              {expertise.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
                    <ApperIcon name={item.icon} className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary mb-1">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-bold text-secondary mb-6 text-center">
            Skills & Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Badge variant="default" className="text-sm py-2 px-4">
                  {skill}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;