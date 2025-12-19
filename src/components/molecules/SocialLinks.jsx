import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";

const SocialLinks = ({ links }) => {
  return (
    <div className="flex gap-4">
      {links.map((link, index) => (
        <motion.a
          key={link.Id}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex items-center justify-center text-secondary hover:text-white hover:from-primary hover:to-blue-600 hover:border-transparent hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-110"
        >
          <ApperIcon name={link.icon} className="w-5 h-5" />
        </motion.a>
      ))}
    </div>
  );
};

export default SocialLinks;