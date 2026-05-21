




import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import useAuthUser from "../hooks/useAuthUser";
import {
  BellIcon,
  HomeIcon,
  ShipWheelIcon,
  UsersIcon,
  MenuIcon,
} from "lucide-react";

const navItems = [
  { name: "Home", path: "/", icon: HomeIcon },
  { name: "Friends", path: "/friends", icon: UsersIcon },
  { name: "Notifications", path: "/notifications", icon: BellIcon },
];

const sidebarVariants = {
  expanded: { width: 280 },
  collapsed: { width: 90 },
};

const navContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const navItem = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

const Sidebar = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const currentPath = location.pathname;
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      variants={sidebarVariants}
      animate={collapsed ? "collapsed" : "expanded"}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      className="hidden lg:flex flex-col h-screen sticky top-0
      bg-base-200 border-r border-base-300 
      backdrop-blur-xl overflow-hidden transition-colors duration-300"
    >
      {/* 🔥 Logo + Toggle */}
      <div className="p-6 border-b border-base-300 flex items-center justify-between">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <motion.div
                whileHover={{ rotate: 20 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <ShipWheelIcon className="size-10 text-primary" />
              </motion.div>

              <span className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Streamify
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setCollapsed(!collapsed)}
          className="text-base-content/70 hover:text-base-content transition"
        >
          <MenuIcon />
        </motion.button>
      </div>

      {/* 🚀 Navigation */}
      <motion.nav
        variants={navContainer}
        initial="hidden"
        animate="visible"
        className="flex-1 p-4 space-y-3"
      >
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = currentPath === item.path;

          return (
            <motion.div key={index} variants={navItem}>
              <Link to={item.path} className="relative">
                <motion.div
                  whileHover={{ x: 6 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer
                  transition-all duration-300
                  ${
                    isActive
                      ? "text-base-content"
                      : "text-base-content/60 hover:text-base-content"
                  }`}
                >
                  {/* Active Background */}
                  {isActive && (
                    <motion.div
                      layoutId="activeBackground"
                      className="absolute inset-0 bg-base-300 rounded-xl border border-base-300"
                      transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    />
                  )}

                  <motion.div
                    animate={isActive ? { scale: 1.2 } : { scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative z-10"
                  >
                    <Icon className="size-5" />
                  </motion.div>

                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="relative z-10 font-medium"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Notification Pulse */}
                  {item.name === "Notifications" && (
                    <motion.span
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="absolute right-4 w-2 h-2 bg-secondary rounded-full"
                    />
                  )}
                </motion.div>
              </Link>
            </motion.div>
          );
        })}
      </motion.nav>

      {/* 👤 Profile Section */}
      <div className="p-5 border-t border-base-300">
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="flex items-center gap-3 bg-base-100 p-3 rounded-xl transition-colors duration-300"
        >
          <div className="relative">
            <img
              src={authUser?.profilePic}
              alt="User Avatar"
              className="w-11 h-11 rounded-full object-cover border border-base-300"
            />
            <motion.span
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-base-200"
            />
          </div>

          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1"
              >
                <p className="font-semibold text-sm text-base-content">
                  {authUser?.fullName}
                </p>
                <p className="text-xs text-success">Online</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;