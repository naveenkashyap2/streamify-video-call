
// import { useState } from "react";
// import {ShipWheelIcon} from "lucide-react"
// import { Link } from "react-router-dom";
// import { signup } from "../lib/api";
// import { useMutation, useQueryClient } from "@tanstack/react-query";

// const SignUpPage = () => {
// const [signupData, setSignupData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//   });

//   const queryClient = useQueryClient();
//   const {
//     mutate: signupMutation,
//     isPanding,
//     error,
//   } = useMutation({
//     mutationFn: signup,
//     onSuccess: () => queryClient.invalidateQueries({queryKey:["authUser"]}),
//   });

 

// const handleSignup = (e) => {
//     e.preventDefault();
//     signupMutation(signupData)
    
//   };

//   return  <div
//   className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"data-theme="forest">
//     <div  className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden">
//      {/* SIGNUP FORM - LEFT SIDE */}
     
//      <div className="w-full lg:w-1/2 p-4 sm:p-8 flex flex-col">
//          {/* LOGO */}

//          <div  className="mb-4 flex items-center justify-start gap-2" >
//             <ShipWheelIcon className="size-9 text-primary" />
//             <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
//               Streamify
//             </span>

//          </div>


//                    {/* ERROR MESSAGE IF ANY */}
//           {error && (
//             <div className="alert alert-error mb-4">
//               <span>{error.response.data.message}</span>
//             </div>
//           )}

         

//          <div className="w-full">
//            <form onSubmit={handleSignup}>
//              <div className="space-y-4" >
//                 <div>
//                     <h2 className="text-xl font-semibold">Create an Account</h2>
//                     <p className="text-sm opacity-70">
//                        Join Streamify and start your language learning adventure!
 
//                     </p>
//                 </div>
                
//                 <div className="space-y-3">
//                     <div className="form-control w-full">
//                     <label className="label">
//                       <span className="label-text">Full Name</span>
//                     </label>
                     
//                        <input
//                       type="text"
//                       placeholder="Naveen Kyp"
//                       className="input input-bordered w-full"
//                       value={signupData.fullName}
//                       onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
//                       required
//                     />

//                     </div>

//                     {/* EMAIL */}
//                                       <div className="form-control w-full">
//                     <label className="label">
//                       <span className="label-text">Email</span>
//                     </label>
//                     <input
//                       type="email"
//                       placeholder="nk@gmail.com"
//                       className="input input-bordered w-full"
//                       value={signupData.email}
//                       onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
//                       required
//                     />
//                   </div>

//                   {/* PASSWORD */}

//                   <div className="form-control w-full">
//                     <label className="label">
//                       <span className="label-text">Password</span>
//                     </label>
//                     <input
//                       type="password"
//                       placeholder="********"
//                       className="input input-bordered w-full"
//                       value={signupData.password}
//                       onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
//                       required
//                     />
//                     <p className="text-xs opacity-70 mt-1">
//                       Password must be at least 6 characters long
//                     </p>
//                   </div>


//                   <div className="form-control">
//                     <label className="label cursor-pointer justify-start gap-2">
//                       <input type="checkbox" className="checkbox checkbox-sm" required />
//                       <span className="text-xs leading-tight">
//                         I agree to the{" "}
//                         <span className="text-primary hover:underline">terms of service</span> and{" "}
//                         <span className="text-primary hover:underline">privacy policy</span>
//                       </span>
//                     </label>
//                   </div>

//                 </div>


//                 <button className="btn btn-primary w-full" type="submit">
//                    {isPanding ? (
//                     <>
//                  <span className="loading loading-spinner loading-xs"></span>
//                     </>
//                    ):(
//                 "Create Account"
//                    )}
//                 </button>

//                  <div className="text-center mt-4">
//                   <p className="text-sm">
//                     Already have an account?{" "}
//                     <Link to="/login" className="text-primary hover:underline">
//                       Sign in
//                     </Link>
//                   </p>
//                 </div>


//              </div>
//            </form>
//          </div>






//      </div>
       
//      {/* SIGNUP FORM - RIGHT SIDE */}

//        <div className="hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center">
//           <div className="max-w-md p-8">
//             {/* Illustration */}
//             <div className="relative aspect-square max-w-sm mx-auto">
//               <img src="/i.png" alt="Language connection illustration" className="w-full h-full" />
//             </div>

//             <div className="text-center space-y-3 mt-6">
//               <h2 className="text-xl font-semibold">Connect with language partners worldwide</h2>
//               <p className="opacity-70">
//                 Practice conversations, make friends, and improve your language skills together
//               </p>
//             </div>
//           </div>
//         </div>
//     </div>

//   </div>
// }

// export default SignUpPage







import { useState } from "react";
import { ShipWheelIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { signup } from "../lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";

const SignUpPage = () => {
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const queryClient = useQueryClient();

  const {
    mutate: signupMutation,
    isPending,
    error,
  } = useMutation({
    mutationFn: signup,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["authUser"] }),
  });

  const handleSignup = (e) => {
    e.preventDefault();
    signupMutation(signupData);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]">
      
      {/* 🔥 Animated Background Blobs */}
      <motion.div
        animate={{ x: [0, 100, -100, 0], y: [0, -50, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute w-96 h-96 bg-purple-600/30 rounded-full blur-3xl top-[-100px] left-[-100px]"
      />
      <motion.div
        animate={{ x: [0, -120, 120, 0], y: [0, 80, -80, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl bottom-[-100px] right-[-100px]"
      />

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-5xl mx-auto rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl flex overflow-hidden"
      >
        {/* LEFT SIDE FORM */}
        <div className="w-full lg:w-1/2 p-10 text-white">
          
          {/* Logo */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <ShipWheelIcon className="size-9 text-purple-400" />
            <span className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">
              Streamify
            </span>
          </motion.div>

          {/* Error */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/40 p-3 rounded-lg mb-4 text-sm">
              {error.response?.data?.message}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold">
                Create your account
              </h2>
              <p className="text-sm text-gray-400 mt-1">
                Start your journey with Streamify today 🚀
              </p>
            </div>

            {/* Input Fields */}
            <div className="space-y-4">
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-purple-400 outline-none transition"
                value={signupData.fullName}
                onChange={(e) =>
                  setSignupData({
                    ...signupData,
                    fullName: e.target.value,
                  })
                }
                required
              />

              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-purple-400 outline-none transition"
                value={signupData.email}
                onChange={(e) =>
                  setSignupData({
                    ...signupData,
                    email: e.target.value,
                  })
                }
                required
              />

              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-purple-400 outline-none transition"
                value={signupData.password}
                onChange={(e) =>
                  setSignupData({
                    ...signupData,
                    password: e.target.value,
                  })
                }
                required
              />
            </div>

            {/* Terms */}
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <input type="checkbox" required />
              <span>
                I agree to the{" "}
                <span className="text-purple-400 hover:underline cursor-pointer">
                  Terms
                </span>{" "}
                and{" "}
                <span className="text-purple-400 hover:underline cursor-pointer">
                  Privacy Policy
                </span>
              </span>
            </div>

            {/* Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-500 to-cyan-500 hover:opacity-90 transition shadow-lg"
              type="submit"
            >
              {isPending ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                "Create Account"
              )}
            </motion.button>

            <div className="text-center text-sm text-gray-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-purple-400 hover:underline"
              >
                Sign in
              </Link>
            </div>
          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden lg:flex w-1/2 items-center justify-center p-10">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center text-white space-y-6"
          >
            <img
              src="/i.png"
              alt="illustration"
              className="w-80 mx-auto drop-shadow-2xl"
            />
            <h2 className="text-2xl font-semibold">
              Connect Globally 🌍
            </h2>
            <p className="text-gray-400">
              Practice conversations, make friends, and improve your
              language skills worldwide.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUpPage;