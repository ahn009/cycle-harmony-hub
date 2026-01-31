import { motion } from "framer-motion";
import meditationImage from "@/assets/meditation-hero.png";

export const HeroSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.1 }}
      className="glass-card p-6 overflow-hidden relative"
    >
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <span className="text-xs font-medium text-primary uppercase tracking-wider">
            ✨ Featured
          </span>
          <h2 className="text-xl font-serif text-foreground mt-2">
            Embrace Your Inner Rhythm
          </h2>
          <p className="text-sm text-muted-foreground mt-2">
            Your cycle is your superpower. Learn to flow with it, not against it. 🌸
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium"
          >
            Start Journey →
          </motion.button>
        </div>
        <motion.img
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          src={meditationImage}
          alt="Meditation"
          className="w-28 h-28 object-cover rounded-2xl"
        />
      </div>
    </motion.section>
  );
};
