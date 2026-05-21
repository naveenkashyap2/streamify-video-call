// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { useEffect, useState } from "react";
// import {
//   getOutgoingFriendReqs,
//   getRecommendedUsers,
//   getUserFriends,
//   sendFriendRequest,
// } from "../lib/api";
// import { Link } from "react-router";
// import { CheckCircleIcon, MapPinIcon, UserPlusIcon, UsersIcon } from "lucide-react";

// import { capitialize } from "../lib/utils";

// import FriendCard, { getLanguageFlag } from "../components/FriendCard";
// import NoFriendsFound from "../components/NoFriendsFound";

// const HomePage = () => {
//   const queryClient = useQueryClient();
//   const [outgoingRequestsIds, setOutgoingRequestsIds] = useState(new Set());

//   const { data: friends = [], isLoading: loadingFriends } = useQuery({
//     queryKey: ["friends"],
//     queryFn: getUserFriends,
//   });

//   const { data: recommendedUsers = [], isLoading: loadingUsers } = useQuery({
//     queryKey: ["users"],
//     queryFn: getRecommendedUsers,
//   });

//   const { data: outgoingFriendReqs } = useQuery({
//     queryKey: ["outgoingFriendReqs"],
//     queryFn: getOutgoingFriendReqs,
//   });

//   const { mutate: sendRequestMutation, isPending } = useMutation({
//     mutationFn: sendFriendRequest,
//     onSuccess: () => queryClient.invalidateQueries({ queryKey: ["outgoingFriendReqs"] }),
//   });

//   useEffect(() => {
//     const outgoingIds = new Set();
//     if (outgoingFriendReqs && outgoingFriendReqs.length > 0) {
//       outgoingFriendReqs.forEach((req) => {
//         outgoingIds.add(req.recipient._id);
//       });
//       setOutgoingRequestsIds(outgoingIds);
//     }
//   }, [outgoingFriendReqs]);

//   return (
//     <div className="p-4 sm:p-6 lg:p-8">
//       <div className="container mx-auto space-y-10">
//         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//           <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Your Friends</h2>
//           <Link to="/notifications" className="btn btn-outline btn-sm">
//             <UsersIcon className="mr-2 size-4" />
//             Friend Requests
//           </Link>
//         </div>

//         {loadingFriends ? (
//           <div className="flex justify-center py-12">
//             <span className="loading loading-spinner loading-lg" />
//           </div>
//         ) : friends.length === 0 ? (
//           <NoFriendsFound />
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//             {friends.map((friend) => (
//               <FriendCard key={friend._id} friend={friend} />
//             ))}
//           </div>
//         )}

//         <section>
//           <div className="mb-6 sm:mb-8">
//             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//               <div>
//                 <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Meet New Learners</h2>
//                 <p className="opacity-70">
//                   Discover perfect language exchange partners based on your profile
//                 </p>
//               </div>
//             </div>
//           </div>

//           {loadingUsers ? (
//             <div className="flex justify-center py-12">
//               <span className="loading loading-spinner loading-lg" />
//             </div>
//           ) : recommendedUsers.length === 0 ? (
//             <div className="card bg-base-200 p-6 text-center">
//               <h3 className="font-semibold text-lg mb-2">No recommendations available</h3>
//               <p className="text-base-content opacity-70">
//                 Check back later for new language partners!
//               </p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {recommendedUsers.map((user) => {
//                 const hasRequestBeenSent = outgoingRequestsIds.has(user._id);

//                 return (
//                   <div
//                     key={user._id}
//                     className="card bg-base-200 hover:shadow-lg transition-all duration-300"
//                   >
//                     <div className="card-body p-5 space-y-4">
//                       <div className="flex items-center gap-3">
//                         <div className="avatar size-16 rounded-full">
//                           <img src={user.profilePic} alt={user.fullName} />
//                         </div>

//                         <div>
//                           <h3 className="font-semibold text-lg">{user.fullName}</h3>
//                           {user.location && (
//                             <div className="flex items-center text-xs opacity-70 mt-1">
//                               <MapPinIcon className="size-3 mr-1" />
//                               {user.location}
//                             </div>
//                           )}
//                         </div>
//                       </div>

//                       {/* Languages with flags */}
//                       <div className="flex flex-wrap gap-1.5">
//                         <span className="badge badge-secondary">
//                           {getLanguageFlag(user.nativeLanguage)}
//                           Native: {capitialize(user.nativeLanguage)}
//                         </span>
//                         <span className="badge badge-outline">
//                           {getLanguageFlag(user.learningLanguage)}
//                           Learning: {capitialize(user.learningLanguage)}
//                         </span>
//                       </div>

//                       {user.bio && <p className="text-sm opacity-70">{user.bio}</p>}

//                       {/* Action button */}
//                       <button
//                         className={`btn w-full mt-2 ${
//                           hasRequestBeenSent ? "btn-disabled" : "btn-primary"
//                         } `}
//                         onClick={() => sendRequestMutation(user._id)}
//                         disabled={hasRequestBeenSent || isPending}
//                       >
//                         {hasRequestBeenSent ? (
//                           <>
//                             <CheckCircleIcon className="size-4 mr-2" />
//                             Request Sent
//                           </>
//                         ) : (
//                           <>
//                             <UserPlusIcon className="size-4 mr-2" />
//                             Send Friend Request
//                           </>
//                         )}
//                       </button>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// };

// export default HomePage;


// ye baad vala code hai 


// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { useEffect, useState } from "react";
// import {
//   getOutgoingFriendReqs,
//   getRecommendedUsers,
//   getUserFriends,
//   sendFriendRequest,
// } from "../lib/api";
// import { Link } from "react-router-dom";
// import {
//   CheckCircleIcon,
//   MapPinIcon,
//   UserPlusIcon,
//   UsersIcon,
//   Sparkles,
// } from "lucide-react";

// import { capitialize } from "../lib/utils";
// import FriendCard, { getLanguageFlag } from "../components/FriendCard";
// import NoFriendsFound from "../components/NoFriendsFound";

// const HomePage = () => {
//   const queryClient = useQueryClient();
//   const [outgoingRequestsIds, setOutgoingRequestsIds] = useState(new Set());

//   const { data: friends = [], isLoading: loadingFriends } = useQuery({
//     queryKey: ["friends"],
//     queryFn: getUserFriends,
//   });

//   const { data: recommendedUsers = [], isLoading: loadingUsers } = useQuery({
//     queryKey: ["users"],
//     queryFn: getRecommendedUsers,
//   });

//   const { data: outgoingFriendReqs } = useQuery({
//     queryKey: ["outgoingFriendReqs"],
//     queryFn: getOutgoingFriendReqs,
//   });

//   const { mutate: sendRequestMutation, isPending } = useMutation({
//     mutationFn: sendFriendRequest,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["outgoingFriendReqs"] });
//     },
//   });

//   useEffect(() => {
//     const outgoingIds = new Set();
//     if (outgoingFriendReqs?.length) {
//       outgoingFriendReqs.forEach((req) => {
//         outgoingIds.add(req.recipient._id);
//       });
//     }
//     setOutgoingRequestsIds(outgoingIds);
//   }, [outgoingFriendReqs]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300 p-4 sm:p-6 lg:p-8">
//       <div className="max-w-7xl mx-auto space-y-12">

//         {/* ===== FRIENDS SECTION ===== */}
//         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//           <h2 className="text-3xl font-bold flex items-center gap-2">
//             <UsersIcon className="text-primary" />
//             Your Friends
//           </h2>

//           <Link
//             to="/notifications"
//             className="btn btn-outline btn-sm hover:scale-105 transition"
//           >
//             <UsersIcon className="mr-2 size-4" />
//             Friend Requests
//           </Link>
//         </div>

//         {loadingFriends ? (
//           <div className="flex justify-center items-center py-16">
//             <span className="loading loading-spinner loading-lg text-primary"></span>
//           </div>
//         ) : friends.length === 0 ? (
//           <NoFriendsFound />
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {friends.map((friend) => (
//               <div
//                 key={friend._id}
//                 className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
//               >
//                 <FriendCard friend={friend} />
//               </div>
//             ))}
//           </div>
//         )}

//         {/* ===== DISCOVER SECTION ===== */}
//         <section>
//           <div className="mb-8">
//             <div className="flex items-center gap-2 mb-2">
//               <Sparkles className="text-yellow-400" />
//               <h2 className="text-3xl font-bold">Discover New Friends</h2>
//             </div>
//             <p className="opacity-70">
//               Find people, connect, and grow your network 🚀
//             </p>
//           </div>

//           {loadingUsers ? (
//             <div className="flex justify-center py-16">
//               <span className="loading loading-spinner loading-lg text-primary"></span>
//             </div>
//           ) : recommendedUsers.length === 0 ? (
//             <div className="card bg-base-200 p-6 text-center shadow-md">
//               <h3 className="font-semibold text-lg mb-2">
//                 No recommendations available
//               </h3>
//               <p className="opacity-70">
//                 Check back later for new friends!
//               </p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

//               {recommendedUsers.map((user) => {
//                 const hasRequestBeenSent = outgoingRequestsIds.has(user._id);

//                 return (
//                   <div
//                     key={user._id}
//                     className="group p-[1px] rounded-2xl bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-2xl transition duration-300"
//                   >
//                     <div className="bg-base-100 rounded-2xl p-5 space-y-4 group-hover:scale-[1.02] transition">

//                       {/* USER INFO */}
//                       <div className="flex items-center gap-4">
//                         <div className="avatar">
//                           <div className="w-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
//                             <img src={user.profilePic} alt={user.fullName} />
//                           </div>
//                         </div>

//                         <div>
//                           <h3 className="font-semibold text-lg">
//                             {user.fullName}
//                           </h3>

//                           {user.location && (
//                             <div className="flex items-center text-xs opacity-70 mt-1">
//                               <MapPinIcon className="size-3 mr-1" />
//                               {user.location}
//                             </div>
//                           )}
//                         </div>
//                       </div>

//                       {/* LANGUAGES */}
//                       <div className="flex flex-wrap gap-2">
//                         <span className="badge badge-secondary">
//                           {getLanguageFlag(user.nativeLanguage)}
//                           Native: {capitialize(user.nativeLanguage)}
//                         </span>

//                         <span className="badge badge-outline">
//                           {getLanguageFlag(user.learningLanguage)}
//                           Learning: {capitialize(user.learningLanguage)}
//                         </span>
//                       </div>

//                       {/* BIO */}
//                       {user.bio && (
//                         <p className="text-sm opacity-70 leading-relaxed line-clamp-2">
//                           {user.bio}
//                         </p>
//                       )}

//                       {/* BUTTON */}
//                       <button
//                         className={`btn w-full mt-2 transition duration-300 ${
//                           hasRequestBeenSent
//                             ? "btn-disabled"
//                             : "btn-primary hover:scale-105 active:scale-95"
//                         }`}
//                         onClick={() => sendRequestMutation(user._id)}
//                         disabled={hasRequestBeenSent || isPending}
//                       >
//                         {hasRequestBeenSent ? (
//                           <>
//                             <CheckCircleIcon className="size-4 mr-2" />
//                             Request Sent
//                           </>
//                         ) : (
//                           <>
//                             <UserPlusIcon className="size-4 mr-2" />
//                             Add Friend
//                           </>
//                         )}
//                       </button>

//                     </div>
//                   </div>
//                 );
//               })}

//             </div>
//           )}
//         </section>

//       </div>
//     </div>
//   );
// };

// export default HomePage;












import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  getOutgoingFriendReqs,
  getRecommendedUsers,
  getUserFriends,
  sendFriendRequest,
} from "../lib/api";
import { Link } from "react-router-dom";
import {
  CheckCircleIcon,
  MapPinIcon,
  UserPlusIcon,
  UsersIcon,
} from "lucide-react";

import { capitialize } from "../lib/utils";
import FriendCard, { getLanguageFlag } from "../components/FriendCard";
import NoFriendsFound from "../components/NoFriendsFound";

const HomePage = () => {
  const queryClient = useQueryClient();
  const [outgoingRequestsIds, setOutgoingRequestsIds] = useState(new Set());

  const { data: friends = [], isLoading: loadingFriends } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  const { data: recommendedUsers = [], isLoading: loadingUsers } = useQuery({
    queryKey: ["users"],
    queryFn: getRecommendedUsers,
  });

  const { data: outgoingFriendReqs } = useQuery({
    queryKey: ["outgoingFriendReqs"],
    queryFn: getOutgoingFriendReqs,
  });

  const { mutate: sendRequestMutation, isPending } = useMutation({
    mutationFn: sendFriendRequest,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["outgoingFriendReqs"] }),
  });

  useEffect(() => {
    const ids = new Set();
    outgoingFriendReqs?.forEach((req) => ids.add(req.recipient?._id));
    setOutgoingRequestsIds(ids);
  }, [outgoingFriendReqs]);

  return (
    <div className="min-h-screen bg-[#020617] text-white relative overflow-hidden">

      {/* 🔥 BACKGROUND GRADIENT BLOBS */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full"></div>

      <div className="relative z-10 container mx-auto px-6 py-10 space-y-16">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            Your Network
          </h1>

          <Link
            to="/notifications"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            <UsersIcon size={18} />
            Requests
          </Link>
        </div>

        {/* FRIENDS SECTION */}
        {loadingFriends ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : friends.length === 0 ? (
          <NoFriendsFound />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {friends.map((friend) => (
              <div
                key={friend._id}
                className="group p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
              >
                <div className="bg-[#020617]/80 backdrop-blur-xl rounded-2xl p-4 group-hover:scale-[1.03] transition">
                  <FriendCard friend={friend} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DISCOVER SECTION */}
        <section>
          <div className="mb-10">
            <h2 className="text-3xl font-bold">Discover People</h2>
            <p className="opacity-60">
              Connect globally and grow your network 🌍
            </p>
          </div>

          {loadingUsers ? (
            <div className="flex justify-center py-20">
              <span className="loading loading-dots loading-lg"></span>
            </div>
          ) : recommendedUsers.length === 0 ? (
            <div className="text-center opacity-70">
              No users found
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommendedUsers.map((user) => {
                const sent = outgoingRequestsIds.has(user._id);

                return (
                  <div
                    key={user._id}
                    className="group p-[1px] rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                  >
                    <div className="bg-[#020617]/90 backdrop-blur-xl rounded-3xl p-6 space-y-4 transition group-hover:scale-[1.04] group-hover:shadow-[0_0_40px_rgba(139,92,246,0.4)]">

                      {/* USER */}
                      <div className="flex items-center gap-4">
                        <img
                          src={user.profilePic}
                          alt=""
                          className="w-16 h-16 rounded-full object-cover border-2 border-purple-500"
                        />

                        <div>
                          <h3 className="font-semibold text-lg">
                            {user.fullName}
                          </h3>
                          {user.location && (
                            <p className="text-xs opacity-70 flex items-center">
                              <MapPinIcon size={12} className="mr-1" />
                              {user.location}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* LANGUAGES */}
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="px-3 py-1 rounded-full bg-purple-500/20">
                          {getLanguageFlag(user.nativeLanguage)}
                          {capitialize(user.nativeLanguage)}
                        </span>

                        <span className="px-3 py-1 rounded-full border border-white/10">
                          {getLanguageFlag(user.learningLanguage)}
                          {capitialize(user.learningLanguage)}
                        </span>
                      </div>

                      {/* BIO */}
                      {user.bio && (
                        <p className="text-sm opacity-70 line-clamp-2">
                          {user.bio}
                        </p>
                      )}

                      {/* BUTTON */}
                      <button
                        onClick={() => sendRequestMutation(user._id)}
                        disabled={sent || isPending}
                        className={`w-full py-2 rounded-xl transition ${
                          sent
                            ? "bg-gray-700 cursor-not-allowed"
                            : "bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 hover:shadow-lg"
                        }`}
                      >
                        {sent ? (
                          <span className="flex items-center justify-center gap-2">
                            <CheckCircleIcon size={16} />
                            Sent
                          </span>
                        ) : (
                          <span className="flex items-center justify-center gap-2">
                            <UserPlusIcon size={16} />
                            Add Friend
                          </span>
                        )}
                      </button>

                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomePage;