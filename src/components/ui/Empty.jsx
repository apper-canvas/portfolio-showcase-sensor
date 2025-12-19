import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";

const Empty = ({ 
  message = "No items found", 
  description = "There's nothing to display at the moment.",
  icon = "Inbox"
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-[300px] text-center px-4"
    >
      <div className="w-24 h-24 mb-6 rounded-full bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <ApperIcon name={icon} className="w-12 h-12 text-blue-400" />
      </div>
      <h3 className="text-xl font-semibold text-secondary mb-2">{message}</h3>
      <p className="text-gray-600 max-w-md">{description}</p>
    </motion.div>
  );
};

export default Empty;