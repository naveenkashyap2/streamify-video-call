



import { useState } from "react";
import {
  ShipWheelIcon,
  Eye,
  EyeOff,
  Sun,
  Moon,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import useLogin from "../hooks/useLogin";
import { motion, AnimatePresence } from "framer-motion";

const LoginPage = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const { isPending, error, loginMutation } = useLogin();

  const handleLogin = (e) => {
    e.preventDefault();
    loginMutation(loginData);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`relative min-h-screen flex items-center justify-center overflow-hidden transition-all duration-700 ${
        darkMode
          ? "bg-gradient-to-br from-black via-gray-900 to-black text-white"
          : "bg-gradient-to-br from-purple-100 via-white to-cyan-100 text-black"
      }`}
    >
      {/* 🌌 Animated Floating Blobs */}
      <motion.div
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute w-96 h-96 bg-purple-600/30 rounded-full blur-3xl top-[-100px] left-[-100px]"
      />
      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl bottom-[-120px] right-[-100px]"
      />

      {/* 🌗 Dark/Light Toggle */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        whileHover={{ rotate: 180 }}
        transition={{ duration: 0.4 }}
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-6 right-6 z-20 p-3 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg"
      >
        {darkMode ? (
          <Sun className="text-yellow-400" size={18} />
        ) : (
          <Moon className="text-purple-600" size={18} />
        )}
      </motion.button>

      {/* 💎 Glass Card */}
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md p-10 rounded-3xl 
        backdrop-blur-2xl bg-white/10 border border-white/20 
        shadow-[0_0_60px_rgba(0,255,255,0.25)]"
      >
        {/* Logo */}
        <div className="mb-8 flex items-center gap-3">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <ShipWheelIcon className="text-cyan-400" size={34} />
          </motion.div>
          <span className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Streamify
          </span>
        </div>

        {/* Error Animation */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/30 p-3 rounded-xl"
            >
              {error.response?.data?.message || "Login failed"}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="email"
            placeholder="Email Address"
            value={loginData.email}
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20
            focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400
            placeholder-gray-400 outline-none transition-all duration-300"
          />

          {/* Password */}
          <div className="relative">
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              required
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20
              focus:ring-2 focus:ring-purple-400 focus:border-purple-400
              placeholder-gray-400 outline-none transition-all duration-300"
            />

            <motion.button
              type="button"
              whileTap={{ scale: 0.8 }}
              whileHover={{ rotate: 15 }}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </motion.button>
          </div>

          {/* Login Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isPending}
            className="w-full py-3 rounded-xl font-semibold
            bg-gradient-to-r from-cyan-500 to-purple-600
            hover:shadow-xl hover:shadow-purple-500/50
            text-white transition-all duration-300"
          >
            {isPending ? "Signing in..." : "Sign In"}
          </motion.button>

          {/* Divider */}
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <div className="flex-1 h-px bg-white/20" />
            OR
            <div className="flex-1 h-px bg-white/20" />
          </div>

          {/* Google Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full flex items-center justify-center gap-3 py-3 rounded-xl
            bg-white text-black font-medium shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <FcGoogle size={20} />
            Continue with Google
          </motion.button>

          <div className="text-center text-sm text-gray-400 mt-4">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-cyan-400 hover:text-purple-400 transition"
            >
              Create one
            </Link>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default LoginPage;