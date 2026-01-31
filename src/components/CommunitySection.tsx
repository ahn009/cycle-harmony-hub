import { motion } from "framer-motion";
import { MessageCircle, Users, Heart } from "lucide-react";
import communityImage from "@/assets/community.png";

const stories = [
  {
    name: "Maya",
    text: "Learning about my luteal phase changed everything! 🌙",
    likes: 24,
  },
  {
    name: "Aisha",
    text: "Finally understanding why some days feel harder 💪",
    likes: 42,
  },
  {
    name: "Sara",
    text: "Cycle syncing my workouts = game changer! 🔥",
    likes: 31,
  },
];

export const CommunitySection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between px-1">
        <h3 className="font-serif text-lg text-foreground">
          Community Stories 💬
        </h3>
        <button className="text-sm text-primary">See all</button>
      </div>
      
      <div className="glass-card p-4 overflow-hidden">
        <img
          src={communityImage}
          alt="Women community"
          className="w-full h-36 object-cover rounded-xl mb-4"
        />
        
        <div className="flex items-center gap-3 mb-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" /> 12.5k members
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="w-4 h-4" /> Active now
          </span>
        </div>
        
        <div className="space-y-3">
          {stories.map((story, index) => (
            <motion.div
              key={story.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="p-3 rounded-xl bg-muted/50 flex items-start gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm">
                {story.name[0]}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{story.name}</p>
                <p className="text-xs text-muted-foreground">{story.text}</p>
              </div>
              <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                <Heart className="w-3 h-3" />
                {story.likes}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
