// const NoFriendsFound = () => {
//   return (
//     <div className="card bg-base-200 p-6 text-center">
//       <h3 className="font-semibold text-lg mb-2">No friends yet</h3>
//       <p className="text-base-content opacity-70">
//         Connect with language partners below to start practicing together!
//       </p>
//     </div>
//   );
// };

// export default NoFriendsFound;






import { motion } from "framer-motion";
import { Users, HeartHandshake } from "lucide-react";

const NoFriendsFound = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex justify-center items-center min-h-[60vh] px-4"
    >
      <motion.div
        whileHover={{ scale: 1.03 }}
        className="relative overflow-hidden bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-indigo-500/20 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl p-8 text-center max-w-md w-full"
      >
        {/* Floating Background Glow */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500 rounded-full blur-3xl opacity-20"></div>

        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex justify-center mb-4"
        >
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-full shadow-lg">
            <Users size={32} className="text-white" />
          </div>
        </motion.div>

        {/* Title */}
        <h3 className="font-bold text-2xl mb-3 text-white">
          No Friends Yet 💔
        </h3>

        {/* Description */}
        <p className="text-gray-300 mb-4 leading-relaxed">
          Don’t worry — every great friendship starts with a simple “Hello”.
          Your future language partner is just one click away.
        </p>

        {/* Extra Loving Text */}
        <p className="text-sm text-gray-400 italic mb-6">
          🌍 Practice together. Grow together. Win together. Real connections
          make real progress.
        </p>

        {/* Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300"
        >
          <HeartHandshake size={18} />
          Find Language Partners
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default NoFriendsFound;





