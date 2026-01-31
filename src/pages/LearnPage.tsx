import { motion } from "framer-motion";
import { Play, Clock, ChevronRight, Headphones, Star, Users } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import meditationImage from "@/assets/meditation-hero.png";
import communityImage from "@/assets/community.png";

const articles = [
  {
    category: "Understanding Your Cycle",
    title: "The Four Phases Explained 🌙",
    duration: "5 min read",
    image: "🌙",
  },
  {
    category: "Nutrition",
    title: "Eating for Each Phase 🥗",
    duration: "7 min read",
    image: "🥗",
  },
  {
    category: "Movement",
    title: "Cycle-Synced Workouts 🧘‍♀️",
    duration: "6 min read",
    image: "🧘‍♀️",
  },
  {
    category: "Hormones",
    title: "Estrogen & Progesterone 101 🔬",
    duration: "8 min read",
    image: "🔬",
  },
];

const videos = [
  { title: "Morning Routine for Your Luteal Phase ☀️", duration: "12:34", views: "2.4k" },
  { title: "Gentle Yoga for Menstruation 🧘‍♀️", duration: "18:45", views: "5.1k" },
  { title: "Cycle Syncing Your Workouts 💪", duration: "15:20", views: "3.8k" },
];

const podcasts = [
  { title: "Hormones & Happiness", host: "Dr. Sarah Chen", duration: "45 min", emoji: "🎙️" },
  { title: "The Menstrual Revolution", host: "Maya Johnson", duration: "32 min", emoji: "🎧" },
  { title: "Cycle-Aligned Living", host: "Wellness Weekly", duration: "28 min", emoji: "🎤" },
];

const experts = [
  { name: "Dr. Amira Hassan", specialty: "Hormonal Health", emoji: "👩‍⚕️", rating: 4.9 },
  { name: "Luna Rivera", specialty: "Cycle Nutrition", emoji: "🥗", rating: 4.8 },
  { name: "Sofia Kim", specialty: "Movement Coach", emoji: "🧘", rating: 4.9 },
];

const courses = [
  { title: "Cycle Mastery 101", lessons: 12, emoji: "🎓", progress: 0 },
  { title: "Hormone Balance", lessons: 8, emoji: "⚖️", progress: 0 },
  { title: "Mindful Menstruation", lessons: 6, emoji: "🧘‍♀️", progress: 0 },
];

const LearnPage = () => {
  return (
    <div className="min-h-screen gradient-dawn pb-32">
      <div className="max-w-md mx-auto px-6 pt-12 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl font-serif text-foreground">Learn 📚</h1>
          <p className="text-muted-foreground mt-1">Wisdom for every phase</p>
        </motion.div>

        {/* Featured */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card overflow-hidden"
        >
          <img
            src={meditationImage}
            alt="Meditation"
            className="w-full h-40 object-cover"
          />
          <div className="p-6 gradient-card">
            <span className="text-xs font-medium text-primary uppercase tracking-wider">✨ Featured</span>
            <h2 className="text-2xl font-serif text-foreground mt-2">
              Cycle-Aligned Living: A Complete Guide
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              Discover how to work with your body's natural rhythm for more energy, balance, and well-being. 🌸
            </p>
            <button className="mt-4 flex items-center gap-2 text-primary font-medium">
              <Play className="w-4 h-4" />
              Start Learning
            </button>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-card p-4"
        >
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-serif text-foreground">50+</p>
              <p className="text-xs text-muted-foreground">Articles 📖</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-foreground">25+</p>
              <p className="text-xs text-muted-foreground">Videos 🎬</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-foreground">10+</p>
              <p className="text-xs text-muted-foreground">Experts 👩‍⚕️</p>
            </div>
          </div>
        </motion.section>

        {/* Courses */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-foreground">Courses 🎓</h3>
            <button className="text-sm text-primary">See all</button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6">
            {courses.map((course, index) => (
              <motion.button
                key={course.title}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + index * 0.1 }}
                className="glass-card p-4 min-w-[160px] flex-shrink-0 text-left gradient-card"
              >
                <span className="text-3xl">{course.emoji}</span>
                <h4 className="font-medium text-foreground mt-3">{course.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">{course.lessons} lessons</p>
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Articles */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-foreground">Articles 📝</h3>
            <button className="text-sm text-primary">See all</button>
          </div>
          <div className="space-y-3">
            {articles.map((article, index) => (
              <motion.button
                key={article.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + index * 0.1 }}
                className="w-full glass-card p-4 flex items-center gap-4 text-left hover:shadow-card transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl">
                  {article.image}
                </div>
                <div className="flex-1">
                  <span className="text-xs text-muted-foreground">{article.category}</span>
                  <h4 className="font-medium text-foreground">{article.title}</h4>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <Clock className="w-3 h-3" />
                    {article.duration}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Videos */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-foreground">Video Guides 🎬</h3>
            <button className="text-sm text-primary">See all</button>
          </div>
          <div className="space-y-3">
            {videos.map((video, index) => (
              <motion.button
                key={video.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 + index * 0.1 }}
                className="w-full glass-card p-4 flex items-center gap-4 text-left"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Play className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{video.title}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-muted-foreground">{video.duration}</span>
                    <span className="text-xs text-muted-foreground">👁️ {video.views}</span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Podcasts */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-foreground">Podcasts 🎧</h3>
            <button className="text-sm text-primary">See all</button>
          </div>
          <div className="space-y-3">
            {podcasts.map((podcast, index) => (
              <motion.button
                key={podcast.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.75 + index * 0.1 }}
                className="w-full glass-card p-4 flex items-center gap-4 text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-phase-luteal/20 flex items-center justify-center text-2xl">
                  {podcast.emoji}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{podcast.title}</h4>
                  <p className="text-xs text-muted-foreground">by {podcast.host}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Headphones className="w-3 h-3" />
                  {podcast.duration}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Experts */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-foreground">Meet Our Experts 👩‍⚕️</h3>
            <button className="text-sm text-primary">See all</button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6">
            {experts.map((expert, index) => (
              <motion.button
                key={expert.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.95 + index * 0.1 }}
                className="glass-card p-4 min-w-[140px] flex-shrink-0 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-3xl mx-auto">
                  {expert.emoji}
                </div>
                <h4 className="font-medium text-foreground mt-3 text-sm">{expert.name}</h4>
                <p className="text-xs text-muted-foreground">{expert.specialty}</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <Star className="w-3 h-3 text-phase-follicular fill-phase-follicular" />
                  <span className="text-xs text-foreground">{expert.rating}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Community Stories */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="glass-card overflow-hidden"
        >
          <img
            src={communityImage}
            alt="Community"
            className="w-full h-32 object-cover"
          />
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-5 h-5 text-primary" />
              <h3 className="font-serif text-lg text-foreground">Community Stories 💬</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Join 12,500+ women sharing their cycle journey. Get support, tips, and inspiration from real experiences. 🌸
            </p>
            <button className="mt-4 w-full py-3 rounded-xl bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-colors">
              Join the Community →
            </button>
          </div>
        </motion.section>

        {/* Daily Tip */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="glass-card p-5 gradient-card"
        >
          <div className="flex items-start gap-3">
            <span className="text-3xl">💡</span>
            <div>
              <h3 className="font-serif text-lg text-foreground">Daily Tip</h3>
              <p className="text-sm text-muted-foreground mt-1">
                During your luteal phase, your body craves more calories. Honor this by eating slightly more—especially complex carbs and healthy fats! 🥑
              </p>
            </div>
          </div>
        </motion.section>
      </div>
      <BottomNav />
    </div>
  );
};

export default LearnPage;
