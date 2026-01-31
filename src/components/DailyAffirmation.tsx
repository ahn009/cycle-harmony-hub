import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

const affirmations = [
  { text: "I trust my body's wisdom and honor its needs.", emoji: "🌸" },
  { text: "I am exactly where I need to be in my journey.", emoji: "🦋" },
  { text: "My cycle is a gift that connects me to my power.", emoji: "🌙" },
  { text: "I embrace each phase with grace and self-compassion.", emoji: "💫" },
  { text: "I am worthy of rest, joy, and everything in between.", emoji: "🌿" },
  { text: "My body knows how to heal and restore itself.", emoji: "✨" },
  { text: "I flow with life instead of fighting against it.", emoji: "🌊" },
];

export const DailyAffirmation = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const refreshAffirmation = () => {
    setCurrentIndex((prev) => (prev + 1) % affirmations.length);
  };

  const { text, emoji } = affirmations[currentIndex];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-card p-6 gradient-card relative overflow-hidden"
    >
      <div className="absolute top-4 right-4 text-4xl opacity-20">{emoji}</div>
      <div className="flex items-start gap-3">
        <span className="text-3xl">{emoji}</span>
        <div className="flex-1">
          <h3 className="font-serif text-lg text-foreground mb-2">
            Daily Affirmation
          </h3>
          <motion.p
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-muted-foreground italic leading-relaxed"
          >
            "{text}"
          </motion.p>
        </div>
        <motion.button
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.3 }}
          onClick={refreshAffirmation}
          className="p-2 rounded-full hover:bg-muted transition-colors"
        >
          <RefreshCw className="w-4 h-4 text-muted-foreground" />
        </motion.button>
      </div>
    </motion.section>
  );
};
