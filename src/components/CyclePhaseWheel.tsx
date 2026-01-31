import { motion } from "framer-motion";

interface CyclePhaseWheelProps {
  currentDay: number;
  cycleLength: number;
  phase: "menstrual" | "follicular" | "ovulation" | "luteal";
}

const phaseInfo = {
  menstrual: {
    name: "Menstrual",
    description: "Rest & Release",
    color: "from-phase-menstrual/30 to-phase-menstrual/10",
    angle: 0,
  },
  follicular: {
    name: "Follicular",
    description: "Rise & Renew",
    color: "from-phase-follicular/30 to-phase-follicular/10",
    angle: 90,
  },
  ovulation: {
    name: "Ovulation",
    description: "Peak & Connect",
    color: "from-phase-ovulation/30 to-phase-ovulation/10",
    angle: 180,
  },
  luteal: {
    name: "Luteal",
    description: "Reflect & Prepare",
    color: "from-phase-luteal/30 to-phase-luteal/10",
    angle: 270,
  },
};

export const CyclePhaseWheel = ({ currentDay, cycleLength, phase }: CyclePhaseWheelProps) => {
  const progress = (currentDay / cycleLength) * 360;
  const info = phaseInfo[phase];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative flex flex-col items-center"
    >
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full bg-primary/10 blur-3xl scale-150" />
      
      {/* Cycle wheel */}
      <div className="relative w-56 h-56">
        {/* Background ring with phases */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Phase segments */}
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="hsl(var(--phase-menstrual))"
            strokeWidth="6"
            strokeDasharray="66 198"
            strokeDashoffset="0"
            opacity="0.3"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="hsl(var(--phase-follicular))"
            strokeWidth="6"
            strokeDasharray="66 198"
            strokeDashoffset="-66"
            opacity="0.3"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="hsl(var(--phase-ovulation))"
            strokeWidth="6"
            strokeDasharray="66 198"
            strokeDashoffset="-132"
            opacity="0.3"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="hsl(var(--phase-luteal))"
            strokeWidth="6"
            strokeDasharray="66 198"
            strokeDashoffset="-198"
            opacity="0.3"
          />
          
          {/* Progress arc */}
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke={`hsl(var(--phase-${phase}))`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${(progress / 360) * 264} 264`}
            initial={{ strokeDasharray: "0 264" }}
            animate={{ strokeDasharray: `${(progress / 360) * 264} 264` }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={`w-32 h-32 rounded-full bg-gradient-to-br ${info.color} backdrop-blur-sm flex flex-col items-center justify-center`}
          >
            <span className="text-4xl font-serif font-light text-foreground">
              Day {currentDay}
            </span>
            <span className="text-sm text-muted-foreground mt-1">
              of {cycleLength}
            </span>
          </motion.div>
        </div>

        {/* Current position indicator */}
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1"
          style={{ transformOrigin: "50% 112px" }}
          initial={{ rotate: 0 }}
          animate={{ rotate: progress }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        >
          <div className="w-3 h-3 rounded-full bg-foreground shadow-lg" />
        </motion.div>
      </div>

      {/* Phase label */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-6 text-center"
      >
        <h2 className="text-2xl font-serif text-foreground">{info.name} Phase</h2>
        <p className="text-muted-foreground mt-1">{info.description}</p>
      </motion.div>
    </motion.div>
  );
};
