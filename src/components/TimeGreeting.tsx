import { motion } from "framer-motion";
import { Moon, Sun, Sunset } from "lucide-react";

interface TimeGreetingProps {
  name: string;
}

const getTimeOfDay = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 21) return "evening";
  return "night";
};

const greetings = {
  morning: {
    greeting: "Good morning",
    message: "A new day to honor your rhythm",
    icon: Sun,
    iconColor: "text-phase-follicular",
  },
  afternoon: {
    greeting: "Good afternoon",
    message: "You're doing beautifully today",
    icon: Sun,
    iconColor: "text-phase-ovulation",
  },
  evening: {
    greeting: "Good evening",
    message: "Time to wind down gently",
    icon: Sunset,
    iconColor: "text-primary",
  },
  night: {
    greeting: "Good night",
    message: "Rest deeply, rise renewed",
    icon: Moon,
    iconColor: "text-phase-luteal",
  },
};

export const TimeGreeting = ({ name }: TimeGreetingProps) => {
  const timeOfDay = getTimeOfDay();
  const { greeting, message, icon: Icon, iconColor } = greetings[timeOfDay];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between"
    >
      <div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-sm"
        >
          {message}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-serif text-foreground mt-1"
        >
          {greeting}, {name}
        </motion.h1>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className={`p-3 rounded-full bg-muted ${iconColor}`}
      >
        <Icon className="w-6 h-6" />
      </motion.div>
    </motion.div>
  );
};
