

// new code but the 1 code is more simple and the new code is more complex with animation and better design and UI/UX



import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";

const Layout = ({ children, showSidebar = false }) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0b1120] text-white">

      {/* 🔥 Animated Background Blobs */}
      <motion.div
        animate={{ x: [0, 80, -60, 0], y: [0, -60, 60, 0] }}
        transition={{ duration: 30, repeat: Infinity }}
        className="absolute w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-3xl top-[-100px] left-[-100px]"
      />
      <motion.div
        animate={{ x: [0, -100, 80, 0], y: [0, 100, -80, 0] }}
        transition={{ duration: 35, repeat: Infinity }}
        className="absolute w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl bottom-[-120px] right-[-120px]"
      />

      <div className="relative flex">

        {/* 🧩 Sidebar Animation */}
        <AnimatePresence>
          {showSidebar && (
            <motion.div
              initial={{ x: -120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -120, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Sidebar />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 📦 Main Section */}
        <div className="flex-1 flex flex-col min-h-screen backdrop-blur-xl">

          {/* Navbar stays fixed */}
          <Navbar />

          {/* ✨ Page Content Animation */}
          <AnimatePresence mode="wait">
            <motion.main
              key={window.location.pathname}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5 }}
              className="flex-1 overflow-y-auto p-6"
            >
              <div className="max-w-7xl mx-auto">
                {children}
              </div>
            </motion.main>
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
};

export default Layout;