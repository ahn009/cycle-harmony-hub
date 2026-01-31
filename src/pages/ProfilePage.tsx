import { motion } from "framer-motion";
import { User, Settings, Bell, Shield, Heart, LogOut, ChevronRight, Moon, Target, Crown } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

const menuItems = [
  { icon: Bell, label: "Notifications", description: "Manage your reminders", emoji: "🔔" },
  { icon: Moon, label: "Cycle Settings", description: "Update cycle length", emoji: "🌙" },
  { icon: Shield, label: "Privacy", description: "Data & permissions", emoji: "🔒" },
  { icon: Heart, label: "Health Connections", description: "Sync with Apple Health", emoji: "❤️" },
  { icon: Settings, label: "Preferences", description: "App settings", emoji: "⚙️" },
];

const achievements = [
  { title: "First Cycle", emoji: "🌸", completed: true },
  { title: "7 Day Streak", emoji: "🔥", completed: true },
  { title: "Mood Tracker", emoji: "🎭", completed: true },
  { title: "Wellness Pro", emoji: "💪", completed: false },
  { title: "Community Star", emoji: "⭐", completed: false },
];

const goals = [
  { title: "Track Daily", progress: 80, emoji: "📝" },
  { title: "Sleep 8+ Hours", progress: 60, emoji: "😴" },
  { title: "Drink Water", progress: 70, emoji: "💧" },
  { title: "Move Daily", progress: 45, emoji: "🏃‍♀️" },
];

const premiumFeatures = [
  { title: "AI Insights", emoji: "🤖" },
  { title: "Expert Access", emoji: "👩‍⚕️" },
  { title: "Ad-Free", emoji: "✨" },
  { title: "Export Data", emoji: "📊" },
];

const ProfilePage = () => {
  return (
    <div className="min-h-screen gradient-dawn pb-32">
      <div className="max-w-md mx-auto px-6 pt-12 space-y-8">
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1 }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center mb-4 relative"
          >
            <User className="w-12 h-12 text-foreground" />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-phase-ovulation flex items-center justify-center text-sm">
              🌸
            </div>
          </motion.div>
          <h1 className="text-2xl font-serif text-foreground">Sarah ✨</h1>
          <p className="text-muted-foreground">Tracking since Oct 2025</p>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 px-4 py-2 rounded-full bg-muted text-sm font-medium text-foreground hover:bg-muted/80 transition-colors"
          >
            Edit Profile ✏️
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5"
        >
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-serif text-foreground">28</p>
              <p className="text-xs text-muted-foreground">Avg Cycle 📊</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-foreground">5</p>
              <p className="text-xs text-muted-foreground">Avg Period 🩸</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-foreground">4</p>
              <p className="text-xs text-muted-foreground">Cycles 🌙</p>
            </div>
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between px-1">
            <h3 className="font-serif text-lg text-foreground">Achievements 🏆</h3>
            <span className="text-sm text-muted-foreground">3/5</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className={`glass-card p-4 min-w-[100px] flex-shrink-0 text-center ${!achievement.completed && "opacity-50"}`}
              >
                <span className="text-2xl">{achievement.emoji}</span>
                <p className="text-xs text-foreground mt-2 font-medium">{achievement.title}</p>
                {achievement.completed && (
                  <span className="text-xs text-primary">✓</span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Goals */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-card p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-foreground flex items-center gap-2">
              <Target className="w-5 h-5" /> Goals
            </h3>
            <button className="text-sm text-primary">Edit</button>
          </div>
          <div className="space-y-4">
            {goals.map((goal, index) => (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-foreground">
                    {goal.emoji} {goal.title}
                  </span>
                  <span className="text-xs text-muted-foreground">{goal.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${goal.progress}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    className="h-full rounded-full bg-primary"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Premium Card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-5 gradient-card overflow-hidden relative"
        >
          <div className="absolute top-3 right-3">
            <Crown className="w-6 h-6 text-phase-follicular" />
          </div>
          <span className="text-xs font-medium text-primary uppercase tracking-wider">
            ✨ Premium
          </span>
          <h3 className="font-serif text-xl text-foreground mt-2">
            Unlock Your Full Potential
          </h3>
          <p className="text-sm text-muted-foreground mt-2">
            Get personalized insights, expert access, and more! 🌸
          </p>
          <div className="flex gap-3 mt-4">
            {premiumFeatures.map((feature) => (
              <div key={feature.title} className="text-center">
                <span className="text-xl">{feature.emoji}</span>
                <p className="text-xs text-muted-foreground mt-1">{feature.title}</p>
              </div>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-4 py-3 rounded-xl bg-primary text-primary-foreground font-medium"
          >
            Try Premium Free →
          </motion.button>
        </motion.section>

        {/* Streak */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="glass-card p-5 text-center"
        >
          <span className="text-4xl">🔥</span>
          <p className="text-3xl font-serif text-foreground mt-2">12 Day Streak!</p>
          <p className="text-sm text-muted-foreground mt-1">
            Keep logging daily to maintain your streak
          </p>
          <div className="flex justify-center gap-1 mt-4">
            {[...Array(7)].map((_, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                  i < 5 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {i < 5 ? "✓" : i === 5 ? "T" : ""}
              </div>
            ))}
          </div>
        </motion.section>

        {/* Menu items */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-2"
        >
          <h3 className="font-serif text-lg text-foreground px-1 mb-3">Settings ⚙️</h3>
          {menuItems.map((item, index) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65 + index * 0.05 }}
              className="w-full glass-card p-4 flex items-center gap-4 text-left hover:shadow-card transition-shadow"
            >
              <div className="p-2 rounded-xl bg-muted text-lg">
                {item.emoji}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{item.label}</h4>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </motion.button>
          ))}
        </motion.div>

        {/* More Options */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="space-y-2"
        >
          <h3 className="font-serif text-lg text-foreground px-1 mb-3">More 💫</h3>
          <motion.button
            className="w-full glass-card p-4 flex items-center gap-4 text-left"
          >
            <div className="p-2 rounded-xl bg-muted text-lg">🎁</div>
            <div className="flex-1">
              <h4 className="font-medium text-foreground">Invite Friends</h4>
              <p className="text-xs text-muted-foreground">Get 1 month free premium</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </motion.button>
          <motion.button
            className="w-full glass-card p-4 flex items-center gap-4 text-left"
          >
            <div className="p-2 rounded-xl bg-muted text-lg">💬</div>
            <div className="flex-1">
              <h4 className="font-medium text-foreground">Support</h4>
              <p className="text-xs text-muted-foreground">Get help from our team</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </motion.button>
          <motion.button
            className="w-full glass-card p-4 flex items-center gap-4 text-left"
          >
            <div className="p-2 rounded-xl bg-muted text-lg">⭐</div>
            <div className="flex-1">
              <h4 className="font-medium text-foreground">Rate Us</h4>
              <p className="text-xs text-muted-foreground">Share your feedback</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </motion.button>
        </motion.section>

        {/* App Version */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95 }}
          className="text-center py-4"
        >
          <p className="text-xs text-muted-foreground">Solu v2.0.0 • Made with 💕</p>
        </motion.div>

        {/* Logout */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="w-full p-4 flex items-center justify-center gap-2 text-muted-foreground hover:text-destructive transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </motion.button>
      </div>
      <BottomNav />
    </div>
  );
};

export default ProfilePage;
