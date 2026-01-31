import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface InsightCardProps {
  phase: "menstrual" | "follicular" | "ovulation" | "luteal";
}

const insights = {
  menstrual: {
    title: "Honor Your Rest",
    body: "Your body is releasing and renewing. This is a sacred time to slow down, reflect, and give yourself permission to rest deeply. Energy is naturally lower—embrace it.",
    tip: "Try gentle stretching or a warm bath today",
  },
  follicular: {
    title: "Fresh Energy Rising",
    body: "As estrogen builds, so does your creativity and motivation. Your brain is primed for learning and starting new projects. This is your spring—plant new seeds.",
    tip: "Great day to brainstorm or try something new",
  },
  ovulation: {
    title: "Radiate & Connect",
    body: "You're at your peak! Communication flows easily, confidence is high, and you may feel drawn to social connection. Your body is at its most resilient.",
    tip: "Schedule important conversations today",
  },
  luteal: {
    title: "Turn Inward",
    body: "Progesterone rises, inviting you to slow down and complete tasks rather than start new ones. Your intuition is heightened—listen to what your body needs.",
    tip: "Focus on finishing what you've started",
  },
};

export const InsightCard = ({ phase }: InsightCardProps) => {
  const { title, body, tip } = insights[phase];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-6 gradient-card"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-xl bg-accent">
          <Sparkles className="w-5 h-5 text-accent-foreground" />
        </div>
        <div className="flex-1">
          <h3 className="font-serif text-xl text-foreground">{title}</h3>
          <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
            {body}
          </p>
          <div className="mt-4 p-3 rounded-xl bg-muted/50">
            <p className="text-sm text-foreground/80 italic">✨ {tip}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
