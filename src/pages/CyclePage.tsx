import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, Droplets, ThermometerSun, Brain, Zap } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import cycleImage from "@/assets/cycle-phases.png";

const phases = [
  { name: "Menstrual", days: "1-5", color: "bg-phase-menstrual", emoji: "🩸", description: "Rest & Release" },
  { name: "Follicular", days: "6-13", color: "bg-phase-follicular", emoji: "🌱", description: "Rise & Renew" },
  { name: "Ovulation", days: "14-16", color: "bg-phase-ovulation", emoji: "🌸", description: "Peak & Connect" },
  { name: "Luteal", days: "17-28", color: "bg-phase-luteal", emoji: "🌙", description: "Reflect & Prepare" },
];

const symptoms = [
  { icon: Droplets, label: "Flow", emoji: "💧" },
  { icon: ThermometerSun, label: "Temp", emoji: "🌡️" },
  { icon: Brain, label: "Mood", emoji: "🧠" },
  { icon: Zap, label: "Energy", emoji: "⚡" },
];

const currentMonth = "January 2026";
const daysInMonth = 31;
const startDay = 3; // Wednesday
const currentDay = 18;
const cycleStart = 1;

const predictions = [
  { title: "Next Period", date: "Feb 9", emoji: "🩸", daysAway: 10 },
  { title: "Fertile Window", date: "Feb 5-8", emoji: "🌸", daysAway: 6 },
  { title: "Ovulation", date: "Feb 7", emoji: "✨", daysAway: 8 },
];

const recentSymptoms = [
  { day: 17, symptoms: ["Cramps 😣", "Fatigue 😴"] },
  { day: 16, symptoms: ["Bloating 🫃", "Mood swings 🎭"] },
  { day: 15, symptoms: ["Headache 🤕", "Cravings 🍫"] },
];

const CyclePage = () => {
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: startDay }, (_, i) => i);

  const getPhaseForDay = (day: number) => {
    const cycleDay = ((day - cycleStart + 28) % 28) + 1;
    if (cycleDay <= 5) return "menstrual";
    if (cycleDay <= 13) return "follicular";
    if (cycleDay <= 16) return "ovulation";
    return "luteal";
  };

  return (
    <div className="min-h-screen gradient-dawn pb-32">
      <div className="max-w-md mx-auto px-6 pt-12 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl font-serif text-foreground">Your Cycle 🌙</h1>
          <p className="text-muted-foreground mt-1">Track your rhythm with love</p>
        </motion.div>

        {/* Cycle Art */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4 overflow-hidden"
        >
          <img
            src={cycleImage}
            alt="Cycle phases art"
            className="w-full h-32 object-cover rounded-xl"
          />
        </motion.div>

        {/* Month selector */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-between"
        >
          <button className="p-2 rounded-full hover:bg-muted transition-colors">
            <ChevronLeft className="w-5 h-5 text-muted-foreground" />
          </button>
          <h2 className="text-xl font-serif text-foreground">{currentMonth}</h2>
          <button className="p-2 rounded-full hover:bg-muted transition-colors">
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </motion.div>

        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5"
        >
          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 mb-3">
            {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
              <div key={i} className="text-center text-xs text-muted-foreground font-medium py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-1">
            {emptyDays.map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            {days.map((day) => {
              const phase = getPhaseForDay(day);
              const isToday = day === currentDay;
              return (
                <motion.button
                  key={day}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + day * 0.01 }}
                  className={`aspect-square rounded-full flex items-center justify-center text-sm relative transition-all
                    ${isToday ? "ring-2 ring-primary ring-offset-2 ring-offset-card" : ""}
                    ${phase === "menstrual" ? "bg-phase-menstrual/20 text-foreground" : ""}
                    ${phase === "follicular" ? "bg-phase-follicular/20 text-foreground" : ""}
                    ${phase === "ovulation" ? "bg-phase-ovulation/20 text-foreground" : ""}
                    ${phase === "luteal" ? "bg-phase-luteal/20 text-foreground" : ""}
                    hover:scale-110
                  `}
                >
                  {day}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Quick Log Symptoms */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          <h3 className="font-serif text-lg text-foreground px-1">Log Today 📝</h3>
          <div className="grid grid-cols-4 gap-3">
            {symptoms.map((symptom, index) => (
              <motion.button
                key={symptom.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35 + index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-card p-4 flex flex-col items-center gap-2 hover:bg-muted/50 transition-colors"
              >
                <span className="text-xl">{symptom.emoji}</span>
                <span className="text-xs text-muted-foreground">{symptom.label}</span>
              </motion.button>
            ))}
          </div>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="w-full glass-card p-4 flex items-center justify-center gap-2 text-primary hover:bg-primary/10 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Add More Symptoms</span>
          </motion.button>
        </motion.section>

        {/* Predictions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-3"
        >
          <h3 className="font-serif text-lg text-foreground px-1">Predictions 🔮</h3>
          <div className="glass-card p-4 space-y-3">
            {predictions.map((pred, index) => (
              <motion.div
                key={pred.title}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
              >
                <span className="text-2xl">{pred.emoji}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{pred.title}</p>
                  <p className="text-xs text-muted-foreground">{pred.date}</p>
                </div>
                <span className="text-xs text-primary font-medium">{pred.daysAway} days</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Recent Symptoms */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          <h3 className="font-serif text-lg text-foreground px-1">Recent Logs 📋</h3>
          <div className="glass-card p-4 space-y-3">
            {recentSymptoms.map((log, index) => (
              <motion.div
                key={log.day}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-muted/30"
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium text-foreground">
                  {log.day}
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Day {log.day}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {log.symptoms.map((symptom) => (
                      <span key={symptom} className="text-xs bg-muted px-2 py-1 rounded-full">
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Phase legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-5"
        >
          <h3 className="font-serif text-lg text-foreground mb-4">Cycle Phases 🌈</h3>
          <div className="space-y-3">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-muted/30"
              >
                <div className={`w-10 h-10 rounded-full ${phase.color} flex items-center justify-center`}>
                  <span className="text-lg">{phase.emoji}</span>
                </div>
                <div className="flex-1">
                  <span className="text-foreground font-medium">{phase.name}</span>
                  <p className="text-xs text-muted-foreground">{phase.description}</p>
                </div>
                <span className="text-xs text-muted-foreground">Days {phase.days}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Cycle Insights */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="glass-card p-5 gradient-card"
        >
          <h3 className="font-serif text-lg text-foreground mb-3">Your Cycle Stats 📊</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 rounded-xl bg-muted/50">
              <p className="text-2xl font-serif text-foreground">28</p>
              <p className="text-xs text-muted-foreground">Avg Cycle Length</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-muted/50">
              <p className="text-2xl font-serif text-foreground">5</p>
              <p className="text-xs text-muted-foreground">Avg Period Days</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-muted/50">
              <p className="text-2xl font-serif text-foreground">92%</p>
              <p className="text-xs text-muted-foreground">Prediction Accuracy</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-muted/50">
              <p className="text-2xl font-serif text-foreground">4</p>
              <p className="text-xs text-muted-foreground">Cycles Tracked</p>
            </div>
          </div>
        </motion.section>
      </div>
      <BottomNav />
    </div>
  );
};

export default CyclePage;
