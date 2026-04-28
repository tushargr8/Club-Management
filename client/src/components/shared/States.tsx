import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  icon?: React.ReactNode;
}

export const EmptyState = ({
  title = 'Nothing here yet',
  description = 'No data available at the moment.',
  action,
  icon,
}: EmptyStateProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center py-20 gap-4 text-center"
  >
    <div className="w-20 h-20 rounded-full bg-white/3 border border-white/10 flex items-center justify-center text-white/20">
      {icon || <span className="text-4xl">⚽</span>}
    </div>
    <div>
      <h3 className="text-white/70 font-semibold text-lg mb-1">{title}</h3>
      <p className="text-white/30 text-sm max-w-xs">{description}</p>
    </div>
    {action && (
      <button onClick={action.onClick} className="btn-primary mt-2">
        {action.label}
      </button>
    )}
  </motion.div>
);

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState = ({ message = 'Something went wrong', onRetry }: ErrorStateProps) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex flex-col items-center justify-center py-20 gap-4"
  >
    <div className="w-16 h-16 rounded-full bg-rm-red/10 border border-rm-red/30 flex items-center justify-center">
      <AlertCircle size={28} className="text-rm-red" />
    </div>
    <p className="text-white/60 text-center max-w-xs">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="btn-secondary flex items-center gap-2">
        <RefreshCw size={16} /> Retry
      </button>
    )}
  </motion.div>
);
