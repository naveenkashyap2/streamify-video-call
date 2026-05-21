



import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import useAuthUser from "../hooks/useAuthUser";
import { BellIcon, LogOutIcon, ShipWheelIcon } from "lucide-react";
import ThemeSelector from "./ThemeSelector";
import useLogout from "../hooks/useLogout";

const Navbar = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const isChatPage = location.pathname?.startsWith("/chat");
  const { logoutMutation } = useLogout();

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 h-16 flex items-center
      bg-gradient-to-r from-[#0f172a]/80 via-[#111827]/80 to-[#0b1120]/80
      backdrop-blur-xl border-b border-white/10 shadow-lg"
    >
      <div className="container mx-auto px-6 flex items-center justify-between w-full">

        {/* 🔥 Animated Logo (Only Chat Page) */}
        <AnimatePresence>
          {isChatPage && (
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
            >
              <Link to="/" className="flex items-center gap-3">
                <motion.div
                  whileHover={{ rotate: 20 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <ShipWheelIcon className="size-9 text-indigo-400" />
                </motion.div>

                <span className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Streamify
                </span>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 🚀 Right Side Controls */}
        <div className="flex items-center gap-4 ml-auto">

          {/* Notification */}
          <Link to="/notifications">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-2 rounded-full bg-white/5 hover:bg-white/10 transition"
            >
              <BellIcon className="h-6 w-6 text-white/70" />

              {/* Animated Notification Dot */}
              <motion.span
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"
              />
            </motion.button>
          </Link>

          {/* Theme Selector */}
          <div className="bg-white/5 p-2 rounded-full backdrop-blur-md">
            <ThemeSelector />
          </div>

          {/* Profile */}
          <motion.div
            whileHover={{ scale: 1.08 }}
            className="relative"
          >
            <img
              src={authUser?.profilePic}
              alt="User Avatar"
              className="w-9 h-9 rounded-full object-cover border border-white/20"
            />

            {/* Online Pulse */}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-[#0f172a]"
            />
          </motion.div>

          {/* Logout */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.85 }}
            onClick={logoutMutation}
            className="p-2 rounded-full bg-white/5 hover:bg-red-500/20 transition"
          >
            <LogOutIcon className="h-6 w-6 text-white/70 hover:text-red-400 transition" />
          </motion.button>

        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;