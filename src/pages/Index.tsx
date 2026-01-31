import { motion } from "framer-motion";
import { Heart, Leaf, Moon, Sparkles } from "lucide-react";
import { TimeGreeting } from "@/components/TimeGreeting";
import { CyclePhaseWheel } from "@/components/CyclePhaseWheel";
import { InsightCard } from "@/components/InsightCard";
import { ActionSuggestion } from "@/components/ActionSuggestion";
import { RhythmIndicator } from "@/components/RhythmIndicator";
import { WebVitals } from "@/components/WebVitals";
import { BottomNav } from "@/components/BottomNav";
import { MoodTracker } from "@/components/MoodTracker";
import { DailyAffirmation } from "@/components/DailyAffirmation";
import { WellnessTips } from "@/components/WellnessTips";
import { CommunitySection } from "@/components/CommunitySection";
import { QuickActions } from "@/components/QuickActions";
import { HeroSection } from "@/components/HeroSection";

// Mock data - in real app this would come from user's cycle tracking
const userData = {
  name: "Sarah",
  currentDay: 18,
  cycleLength: 28,
  phase: "luteal" as const,
  energy: 55,
  mood: 65,
  focus: 70,
};

const actionSuggestions = {
  menstrual: [
    { icon: Moon, title: "Restorative Yoga 🧘‍♀️", description: "Gentle poses for release", duration: "15 min", variant: "primary" as const },
    { icon: Heart, title: "Self-Compassion Journal 📝", description: "Write yourself a letter", duration: "10 min", variant: "accent" as const },
    { icon: Leaf, title: "Warm Nourishment 🍵", description: "Iron-rich meal ideas", variant: "secondary" as const },
  ],
  follicular: [
    { icon: Sparkles, title: "Creative Movement 💃", description: "Dance or flow freely", duration: "20 min", variant: "primary" as const },
    { icon: Leaf, title: "Fresh Start Planning 🌱", description: "Set intentions for this cycle", duration: "15 min", variant: "accent" as const },
    { icon: Heart, title: "Connect with Nature 🌳", description: "A mindful outdoor walk", variant: "secondary" as const },
  ],
  ovulation: [
    { icon: Heart, title: "Heart-Opening Flow ❤️", description: "Energizing yoga sequence", duration: "25 min", variant: "primary" as const },
    { icon: Sparkles, title: "Meaningful Connection 🤝", description: "Reach out to someone you love", variant: "accent" as const },
    { icon: Leaf, title: "Nourish Your Glow 🌟", description: "Antioxidant-rich recipes", variant: "secondary" as const },
  ],
  luteal: [
    { icon: Moon, title: "Calming Breathwork 🌬️", description: "4-7-8 breathing technique", duration: "10 min", variant: "primary" as const },
    { icon: Leaf, title: "Magnesium-Rich Dinner 🥗", description: "Recipes to ease tension", variant: "secondary" as const },
    { icon: Heart, title: "Evening Reflection ✨", description: "Gratitude journaling prompt", duration: "10 min", variant: "accent" as const },
  ],
};

const Index = () => {
  const suggestions = actionSuggestions[userData.phase];

  return (
    <div className="min-h-screen gradient-dawn pb-32">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-40 left-0 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
        />
      </div>

      <div className="relative max-w-md mx-auto px-6 pt-12 space-y-8">
        {/* Time-based greeting */}
        <TimeGreeting name={userData.name} />

        {/* Hero Section */}
        <HeroSection />

        {/* Cycle Phase Wheel */}
        <div className="flex justify-center py-4">
          <CyclePhaseWheel
            currentDay={userData.currentDay}
            cycleLength={userData.cycleLength}
            phase={userData.phase}
          />
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Mood Tracker */}
        <MoodTracker />

        {/* Daily Insight */}
        <InsightCard phase={userData.phase} />

        {/* Daily Affirmation */}
        <DailyAffirmation />

        {/* Web Vitals */}
        <WebVitals />

        {/* Rhythm Indicators */}
        <RhythmIndicator
          energy={userData.energy}
          mood={userData.mood}
          focus={userData.focus}
        />

        {/* Wellness Tips */}
        <WellnessTips phase={userData.phase} />

        {/* Action Suggestions */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          <h3 className="font-serif text-lg text-foreground px-1">
            Aligned Actions for Today 🎯
          </h3>
          <div className="space-y-3">
            {suggestions.map((action, index) => (
              <ActionSuggestion
                key={action.title}
                icon={action.icon}
                title={action.title}
                description={action.description}
                duration={action.duration}
                variant={action.variant}
                delay={index * 0.1}
              />
            ))}
          </div>
        </motion.section>

        {/* Community Section */}
        <CommunitySection />

        {/* Upcoming Events */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="space-y-3"
        >
          <h3 className="font-serif text-lg text-foreground px-1">
            What's Coming Up 📅
          </h3>
          <div className="glass-card p-4 space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-phase-ovulation/10">
              <span className="text-2xl">🌸</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Ovulation Window</p>
                <p className="text-xs text-muted-foreground">In 10 days • Peak fertility</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-phase-menstrual/10">
              <span className="text-2xl">🩸</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Next Period</p>
                <p className="text-xs text-muted-foreground">In 10 days • Feb 9</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
              <span className="text-2xl">💊</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Vitamin Reminder</p>
                <p className="text-xs text-muted-foreground">Daily at 9:00 AM</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Weekly Summary */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="space-y-3"
        >
          <h3 className="font-serif text-lg text-foreground px-1">
            This Week's Highlights ✨
          </h3>
          <div className="glass-card p-5 gradient-card">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 rounded-xl bg-muted/50">
                <p className="text-2xl font-serif text-foreground">5</p>
                <p className="text-xs text-muted-foreground">Days Logged 📝</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-muted/50">
                <p className="text-2xl font-serif text-foreground">3</p>
                <p className="text-xs text-muted-foreground">Workouts 🏋️‍♀️</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-muted/50">
                <p className="text-2xl font-serif text-foreground">7.2h</p>
                <p className="text-xs text-muted-foreground">Avg Sleep 😴</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-muted/50">
                <p className="text-2xl font-serif text-foreground">82%</p>
                <p className="text-xs text-muted-foreground">Cycle Sync 🌙</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Gentle affirmation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center py-8"
        >
          <p className="text-muted-foreground text-sm italic">
            "Your cycle is your superpower. Trust its wisdom." 🦋
          </p>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
};

export default Index;
