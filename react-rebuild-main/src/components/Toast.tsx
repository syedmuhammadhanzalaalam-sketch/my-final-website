import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ToastProps {
  message: string;
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
  isVisible: boolean;
  onClose: () => void;
}

export const Toast = ({ message, icon: Icon, isVisible, onClose }: ToastProps) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] transform transition-all duration-300 ease-out animate-fadeInUp">
      <div className="bg-card p-4 pr-6 rounded-xl shadow-2xl flex items-center space-x-3 border border-border backdrop-blur-sm">
        <Icon size={24} className="text-emerald-500 flex-shrink-0" />
        <p className="text-foreground font-medium">{message}</p>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground absolute top-2 right-2">
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
