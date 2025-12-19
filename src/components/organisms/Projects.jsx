import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import projectService from "@/services/api/projectService";
import ProjectCard from "@/components/molecules/ProjectCard";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Web Development", "Mobile App", "Data Visualization", "Education Tech", "Healthcare"];

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await projectService.getAll();
      setProjects(data);
    } catch (err) {
      setError(err.message || "Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter((project) => project.category === activeFilter);

  if (loading) return <Loading type="skeleton" />;
  if (error) return <ErrorView message={error} onRetry={loadProjects} />;
  if (!projects.length) return <Empty message="No projects available" />;

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 text-primary font-medium text-sm border border-blue-200 mb-4">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-secondary mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A showcase of my recent work across various technologies and industries
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-white text-gray-600 hover:text-primary border border-gray-200 hover:border-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.Id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;