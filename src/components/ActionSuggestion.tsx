import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

interface ActionSuggestionProps {
  icon: LucideIcon;
  title: string;
  description: string;
  duration?: string;
  variant: "primary" | "secondary" | "accent";
  delay?: number;
  onClick?: () => void;
}

const variantStyles = {
  primary: "bg-primary/10 hover:bg-primary/20 border-primary/20",
  secondary: "bg-secondary hover:bg-secondary/80 border-secondary-foreground/10",
  accent: "bg-accent hover:bg-accent/80 border-accent-foreground/10",
};

const iconVariantStyles = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary-foreground/10 text-secondary-foreground",
  accent: "bg-accent-foreground/10 text-accent-foreground",
};

export const ActionSuggestion = ({
  icon: Icon,
  title,
  description,
  duration,
  variant,
  delay = 0,
  onClick,
}: ActionSuggestionProps) => {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.3 + delay }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full p-4 rounded-2xl border ${variantStyles[variant]} transition-all duration-300 text-left group`}
    >
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl ${iconVariantStyles[variant]} transition-transform group-hover:scale-110`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-foreground">{title}</h4>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {duration && (
          <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
            {duration}
          </span>
        )}
      </div>
    </motion.button>
  );
};
