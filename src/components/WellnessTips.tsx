import { motion } from "framer-motion";
import nutritionImage from "@/assets/nutrition-wellness.png";

interface WellnessTipsProps {
  phase: "menstrual" | "follicular" | "ovulation" | "luteal";
}

const tips = {
  menstrual: {
    nutrition: ["Iron-rich foods 🥬", "Warm soups 🍲", "Dark chocolate 🍫"],
    movement: ["Gentle yoga 🧘‍♀️", "Walking 🚶‍♀️", "Stretching 🌸"],
    selfCare: ["Warm baths 🛁", "Early bedtime 😴", "Journal 📝"],
  },
  follicular: {
    nutrition: ["Fresh greens 🥗", "Light proteins 🥚", "Fermented foods 🫙"],
    movement: ["HIIT 💪", "Dancing 💃", "New workouts 🎯"],
    selfCare: ["Try new things ✨", "Social plans 👯‍♀️", "Learn something 📚"],
  },
  ovulation: {
    nutrition: ["Antioxidants 🍓", "Raw veggies 🥕", "Light meals 🥙"],
    movement: ["Cardio 🏃‍♀️", "Group classes 🎾", "High energy 🔥"],
    selfCare: ["Date night 💕", "Big conversations 💬", "Networking 🤝"],
  },
  luteal: {
    nutrition: ["Complex carbs 🍠", "Magnesium foods 🥜", "Comfort meals 🥘"],
    movement: ["Pilates 🧘", "Swimming 🏊‍♀️", "Light weights 🏋️‍♀️"],
    selfCare: ["Cozy nights 🕯️", "Finish projects ✅", "Self-reflection 🪞"],
  },
};

export const WellnessTips = ({ phase }: WellnessTipsProps) => {
  const phaseTips = tips[phase];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="space-y-4"
    >
      <h3 className="font-serif text-lg text-foreground px-1">
        Wellness Tips for Your Phase 🌟
      </h3>
      
      <div className="glass-card p-4 overflow-hidden">
        <img
          src={nutritionImage}
          alt="Wellness nutrition"
          className="w-full h-32 object-cover rounded-xl mb-4"
        />
        
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-2">
            <h4 className="text-xs font-medium text-foreground flex items-center gap-1">
              🍽️ Nutrition
            </h4>
            {phaseTips.nutrition.map((tip) => (
              <p key={tip} className="text-xs text-muted-foreground">{tip}</p>
            ))}
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-medium text-foreground flex items-center gap-1">
              🏃‍♀️ Movement
            </h4>
            {phaseTips.movement.map((tip) => (
              <p key={tip} className="text-xs text-muted-foreground">{tip}</p>
            ))}
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-medium text-foreground flex items-center gap-1">
              💆‍♀️ Self-Care
            </h4>
            {phaseTips.selfCare.map((tip) => (
              <p key={tip} className="text-xs text-muted-foreground">{tip}</p>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};
