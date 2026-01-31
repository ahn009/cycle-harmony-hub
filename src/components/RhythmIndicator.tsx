import { motion } from "framer-motion";

interface RhythmIndicatorProps {
  energy: number; // 0-100
  mood: number; // 0-100
  focus: number; // 0-100
}

const indicators = [
  { key: "energy", label: "Energy", color: "bg-phase-ovulation" },
  { key: "mood", label: "Mood", color: "bg-phase-follicular" },
  { key: "focus", label: "Focus", color: "bg-phase-luteal" },
] as const;

export const RhythmIndicator = ({ energy, mood, focus }: RhythmIndicatorProps) => {
  const values = { energy, mood, focus };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-card p-5"
    >
      <h3 className="font-serif text-lg text-foreground mb-4">Today's Rhythm</h3>
      <div className="space-y-4">
        {indicators.map((indicator, index) => (
          <div key={indicator.key} className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{indicator.label}</span>
              <span className="text-foreground font-medium">
                {values[indicator.key] >= 70 ? "High" : values[indicator.key] >= 40 ? "Moderate" : "Low"}
              </span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${indicator.color}`}
                initial={{ width: 0 }}
                animate={{ width: `${values[indicator.key]}%` }}
                transition={{ duration: 0.8, delay: 0.5 + index * 0.1, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
