import { BellIcon } from "lucide-react";

function NoNotificationsFound() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="size-16 rounded-full bg-base-300 flex items-center justify-center mb-4">
        <BellIcon className="size-8 text-base-content opacity-40" />
      </div>
      <h3 className="text-lg font-semibold mb-2">No notifications yet</h3>
      <p className="text-base-content opacity-70 max-w-md">
        When you receive friend requests or messages, they'll appear here.
      </p>
    </div>
  );
}

export default NoNotificationsFound;


// import { motion } from "framer-motion";
// import { HiOutlineBellAlert } from "react-icons/hi2";
// import { FaRocket } from "react-icons/fa6";
// import { useNavigate } from "react-router-dom";

// function NoNotificationsFound({ notificationFound }) {
//   const navigate = useNavigate();

//   return (
//     <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] px-4">

//       {/* 🔥 Animated Background Blobs */}
//       <motion.div
//         animate={{ x: [0, 50, -50, 0], y: [0, -50, 50, 0] }}
//         transition={{ duration: 20, repeat: Infinity }}
//         className="absolute w-96 h-96 bg-purple-600/30 rounded-full blur-3xl top-10 left-10"
//       />
//       <motion.div
//         animate={{ x: [0, -60, 60, 0], y: [0, 60, -60, 0] }}
//         transition={{ duration: 25, repeat: Infinity }}
//         className="absolute w-96 h-96 bg-pink-500/30 rounded-full blur-3xl bottom-10 right-10"
//       />

//       {/* 🌟 Glass Card */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.8, y: 60 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className="relative backdrop-blur-2xl bg-white/10 border border-white/20 shadow-[0_0_60px_rgba(168,85,247,0.4)] rounded-3xl p-12 max-w-xl w-full text-center text-white"
//       >

//         {/* ✨ Floating Icon */}
//         <motion.div
//           animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
//           transition={{ duration: 4, repeat: Infinity }}
//           className="w-24 h-24 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-2xl mb-8"
//         >
//           <HiOutlineBellAlert className="text-5xl text-white" />
//         </motion.div>

//         {/* Title */}
//         <h2 className="text-3xl font-extrabold tracking-wide mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
//           No Notifications Yet
//         </h2>

//         {/* Description */}
//         <p className="text-white/70 mb-8 text-lg leading-relaxed">
//           Your activity feed is empty for now.  
//           Once someone interacts with you, it will appear here instantly.
//         </p>

//         {/* 🎯 Animated Badge */}
//         {notificationFound && (
//           <motion.div
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ type: "spring", stiffness: 200 }}
//             className="mb-8"
//           >
//             <span className="px-5 py-2 text-sm font-semibold bg-emerald-400/20 border border-emerald-300 text-emerald-200 rounded-full shadow-lg">
//               ✨ notificationFound Activated
//             </span>
//           </motion.div>
//         )}

//         {/* 🚀 Premium CTA */}
//         <motion.button
//           whileHover={{ scale: 1.1 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={() => navigate("/")}
//           className="relative inline-flex items-center gap-3 px-8 py-4 font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full shadow-xl overflow-hidden"
//         >
//           <FaRocket className="text-lg" />
//           Go To Home
//         </motion.button>

//       </motion.div>
//     </div>
//   );
// }

// export default NoNotificationsFound;