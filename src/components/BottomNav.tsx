import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { Home, Calendar, BookOpen, User } from "lucide-react";

const navItems = [
  { icon: Home, label: "Today", path: "/" },
  { icon: Calendar, label: "Cycle", path: "/cycle" },
  { icon: BookOpen, label: "Learn", path: "/learn" },
  { icon: User, label: "Profile", path: "/profile" },
];

export const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-lg border-t border-border px-6 py-3 z-50"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <motion.button
              key={item.label}
              onClick={() => navigate(item.path)}
              whileTap={{ scale: 0.95 }}
              className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <motion.div 
                className={`p-2 rounded-xl transition-colors ${isActive ? "bg-primary/10" : ""}`}
                layoutId="nav-indicator"
              >
                <item.icon className="w-5 h-5" />
              </motion.div>
              <span className="text-xs font-medium">{item.label}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
};
