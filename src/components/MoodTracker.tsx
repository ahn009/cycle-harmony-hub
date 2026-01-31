import { motion } from "framer-motion";
import { useState } from "react";

const moods = [
  { emoji: "😊", label: "Great", color: "bg-phase-ovulation/30" },
  { emoji: "🙂", label: "Good", color: "bg-phase-follicular/30" },
  { emoji: "😐", label: "Okay", color: "bg-secondary" },
  { emoji: "😔", label: "Low", color: "bg-phase-luteal/30" },
  { emoji: "😢", label: "Tough", color: "bg-phase-menstrual/30" },
];

export const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card p-5"
    >
      <h3 className="font-serif text-lg text-foreground mb-4">
        How are you feeling? 💭
      </h3>
      <div className="flex justify-between gap-2">
        {moods.map((mood, index) => (
          <motion.button
            key={mood.label}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedMood(index)}
            className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all flex-1
              ${selectedMood === index ? `${mood.color} ring-2 ring-primary/50` : "hover:bg-muted"}`}
          >
            <span className="text-2xl">{mood.emoji}</span>
            <span className="text-xs text-muted-foreground">{mood.label}</span>
          </motion.button>
        ))}
      </div>
      {selectedMood !== null && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-sm text-muted-foreground mt-4"
        >
          ✨ Logged! Your feelings matter.
        </motion.p>
      )}
    </motion.section>
  );
};
