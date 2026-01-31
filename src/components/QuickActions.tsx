import { motion } from "framer-motion";
import { Droplets, Pill, Moon, Dumbbell, Apple, Calendar } from "lucide-react";

const actions = [
  { icon: Droplets, label: "Log Period", emoji: "🩸", color: "bg-phase-menstrual/20" },
  { icon: Pill, label: "Symptoms", emoji: "💊", color: "bg-phase-luteal/20" },
  { icon: Moon, label: "Sleep", emoji: "😴", color: "bg-phase-luteal/20" },
  { icon: Dumbbell, label: "Exercise", emoji: "🏋️‍♀️", color: "bg-phase-follicular/20" },
  { icon: Apple, label: "Nutrition", emoji: "🍎", color: "bg-secondary" },
  { icon: Calendar, label: "Check-in", emoji: "📅", color: "bg-accent" },
];

export const QuickActions = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="space-y-3"
    >
      <h3 className="font-serif text-lg text-foreground px-1">
        Quick Actions ⚡
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {actions.map((action, index) => (
          <motion.button
            key={action.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`glass-card p-4 flex flex-col items-center gap-2 ${action.color} border-none`}
          >
            <span className="text-xl">{action.emoji}</span>
            <span className="text-xs text-foreground font-medium">{action.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.section>
  );
};
