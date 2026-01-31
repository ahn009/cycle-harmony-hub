import { motion } from "framer-motion";
import { Heart, Moon, Footprints, Droplets, Activity } from "lucide-react";

interface VitalCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  unit: string;
  trend?: "up" | "down" | "stable";
  color: string;
  delay?: number;
}

const VitalCard = ({ icon: Icon, label, value, unit, color, delay = 0 }: VitalCardProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, delay }}
    className="glass-card p-4 flex flex-col items-center gap-2"
  >
    <div className={`p-2 rounded-xl ${color}`}>
      <Icon className="w-5 h-5" />
    </div>
    <div className="text-center">
      <p className="text-2xl font-serif text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{unit}</p>
    </div>
    <p className="text-xs font-medium text-muted-foreground">{label}</p>
  </motion.div>
);

export const WebVitals = () => {
  const vitals = [
    { icon: Heart, label: "Heart Rate", value: "68", unit: "bpm", color: "bg-phase-menstrual/20 text-phase-menstrual" },
    { icon: Moon, label: "Sleep", value: "7.5", unit: "hours", color: "bg-phase-luteal/20 text-phase-luteal" },
    { icon: Footprints, label: "Steps", value: "6.2k", unit: "today", color: "bg-phase-follicular/20 text-phase-follicular" },
    { icon: Droplets, label: "Hydration", value: "5", unit: "glasses", color: "bg-secondary text-secondary-foreground" },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="space-y-3"
    >
      <div className="flex items-center justify-between px-1">
        <h3 className="font-serif text-lg text-foreground">Your Vitals</h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Activity className="w-3 h-3" />
          <span>Synced</span>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {vitals.map((vital, index) => (
          <VitalCard key={vital.label} {...vital} delay={0.3 + index * 0.05} />
        ))}
      </div>
    </motion.section>
  );
};
