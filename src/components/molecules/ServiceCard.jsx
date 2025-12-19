import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:scale-105"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative">
        <div className="w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
          <ApperIcon name={service.icon} className="w-8 h-8 text-white" />
        </div>
        
        <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors duration-300">
          {service.title}
        </h3>
        
        <p className="text-gray-600 leading-relaxed">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
};

export default ServiceCard;