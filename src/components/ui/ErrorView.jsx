import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";
import Button from "@/components/atoms/Button";

const ErrorView = ({ message = "Something went wrong", onRetry }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[300px] text-center px-4"
    >
      <div className="w-20 h-20 mb-6 rounded-full bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
        <ApperIcon name="AlertCircle" className="w-10 h-10 text-red-500" />
      </div>
      <h3 className="text-2xl font-bold text-secondary mb-2">Oops!</h3>
      <p className="text-gray-600 mb-6 max-w-md">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="primary">
          <ApperIcon name="RefreshCw" className="w-4 h-4 mr-2" />
          Try Again
        </Button>
      )}
    </motion.div>
  );
};

export default ErrorView;