import { useEffect, useState } from "react";
import { apiGET, apiPOST } from "../../utils/apiHelper";
import { FiUser, FiMapPin, FiUsers, FiHeart } from "react-icons/fi";
import { toast } from "react-toastify";

function CommunitySection() {
  const [activeTab, setActiveTab] = useState("suggested");
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestedUsers, setSuggestedUsers] = useState([]);
  const [followingList, setFollowingList] = useState([]);

  console.log(followingList);

  const tabs = [
    { id: "suggested", label: "Suggested" },
    { id: "follower", label: "Followers" },
    { id: "following", label: "Following" },
  ];

  const sendFollowRequest = async (id) => {
    try {
      const response = await apiPOST('/follow-request/send-follow-request-admin', {
        followingId: id,
      });

      if (response?.status === 201) {
        toast.success('Request Sent Successfully');
        fetchSuggestedUsers();
      } else {
        toast.error(response?.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Send follow request error', error);
    }
  };

  const unfollowUser = async (id) => {
    try {
      const response = await apiPOST(`/follow-request/unfollow-admin/${id}`);
      console.log(response);

      if (response?.status === 200) {
        toast.success("Unfollowed successfully");
        fetchFollowingList();
        fetchSuggestedUsers();
      } else {
        toast.error(response?.message || "Failed to unfollow");
      }
    } catch (err) {
      console.error("Unfollow error:", err);
      toast.error("Error while unfollowing");
    }
  };

  const fetchSuggestedUsers = async () => {
    try {
      const response = await apiGET("/follow-request/get-near-by-user-admin");
      if (response?.status === 200 && response?.data?.data) {
        setSuggestedUsers(response.data.data);
      } else {
        setSuggestedUsers([]);
      }
    } catch (error) {
      console.error("Error fetching suggested users:", error);
    }
  };

  const fetchFollowingList = async () => {
    try {
      const response = await apiGET("/follow-request/get-following-list-with-pets-admin");
      console.log(response)
      if (response?.status === 200 && response?.data?.data) {
        setFollowingList(response.data.data);
      } else {
        setFollowingList([]);
      }
    } catch (error) {
      console.error("Error fetching following users:", error);
    }
  };

  useEffect(() => {
    fetchSuggestedUsers();
    fetchFollowingList();
  }, []);

  const getFilteredSuggestedUsers = () => {
    return suggestedUsers.filter((user) =>
      (user.username || "").toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  // Helper function to get suggestion factors for a user
  const getSuggestionFactors = (user) => {
    const factors = [];
    
    // Check if user is nearby (you can adjust this logic based on your data)
    if (user.distance || user.isNearby) {
      factors.push({ icon: FiMapPin, text: "Nearby", color: "text-green-600" });
    }
    
    // Check if user is a vet patient
    if (user.isVetPatient || user.patientOf) {
      factors.push({ icon: FiHeart, text: "My Vet Patient", color: "text-red-600" });
    }
    
    // Check for mutual friends/connections
    if (user.mutualFriends > 0) {
      factors.push({ 
        icon: FiUsers, 
        text: `${user.mutualFriends} mutual friend${user.mutualFriends > 1 ? 's' : ''}`, 
        color: "text-blue-600" 
      });
    } else if (user.friendOfFriend) {
      factors.push({ icon: FiUsers, text: "Friend of friend", color: "text-blue-600" });
    }
    
    // If no specific factors, show general suggestion reason
    if (factors.length === 0) {
      factors.push({ icon: FiUsers, text: "Suggested for you", color: "text-gray-600" });
    }
    
    return factors;
  };

  const renderFollowingUsers = () => {
    if (!followingList?.following?.length) {
      return <p className="text-center text-sm text-gray-500">No users found</p>;
    }

    return followingList.following.map((user) => (
      <div key={user.followingId} className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
            <FiUser size={20} />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 text-sm">{user.username}</h3>
            <p className="text-gray-500 text-xs">
              {user.pets?.length > 0
                ? `${user.pets.length} Pet${user.pets.length > 1 ? "s" : ""}`
                : "No pets"}
            </p>
          </div>
        </div>
        <button
          onClick={() => unfollowUser(user.followingId)}
          className="px-4 py-1.5 rounded-full text-xs font-medium bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
        >
          Unfollow
        </button>
      </div>
    ));
  };

  const renderSuggestedUsers = () => {
    if (activeTab !== "suggested") {
      return <p className="text-center text-sm text-gray-500">No users found</p>;
    }

    const filtered = getFilteredSuggestedUsers();
    if (filtered.length === 0) {
      return <p className="text-center text-sm text-gray-500">No users found</p>;
    }

    return filtered.map((user) => {
      const status = user.followRequestStatus;
      const suggestionFactors = getSuggestionFactors(user);

      let buttonText = "Follow";
      let disabled = false;
      let buttonClass = "bg-secondary text-white";

      if (status === "pending") {
        buttonText = "Request Sent";
        disabled = true;
        buttonClass = "bg-gray-100 text-gray-500 cursor-not-allowed";
      } else if (status === "approved") {
        buttonText = "Following";
        disabled = true;
        buttonClass = "bg-gray-100 text-gray-600";
      }

      const displayName = user.username?.trim()
        ? user.username
        : `${user.surName || ""} ${user.firstName || ""}`.trim() || "Unnamed";

      return (
        <div key={user._id} className="flex items-center justify-between py-3 border-b last:border-b-0">
          <div className="flex items-center space-x-3 flex-1">
            {user.profileUrl ? (
              <img
                src={user.profileUrl}
                alt={displayName}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 flex-shrink-0">
                <FiUser size={20} />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-900 text-sm flex items-center gap-2 flex-wrap">
                <span className="truncate">{displayName}</span>
                {user.role === "admin" && (
                  <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full whitespace-nowrap">
                    Clinic Profile
                  </span>
                )}
              </h3>
              <p className="text-gray-500 text-xs truncate">{user.email}</p>
              
              {/* Suggestion Factors */}
              <div className="flex items-center gap-3 mt-1 flex-wrap">
                {suggestionFactors.map((factor, index) => {
                  const IconComponent = factor.icon;
                  return (
                    <div key={index} className="flex items-center gap-1">
                      <IconComponent size={12} className={factor.color} />
                      <span className={`text-[11px] ${factor.color}`}>
                        {factor.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <button
            disabled={disabled}
            onClick={() => sendFollowRequest(user._id)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ml-2 flex-shrink-0 ${buttonClass}`}
          >
            {buttonText}
          </button>
        </div>
      );
    });
  };

  return (
    <div className="w-full max-w-[95vw] sm:max-w-[80vw] md:max-w-[60vw] lg:max-w-[40vw] mx-auto bg-white min-h-screen rounded-lg border my-4">
      <div className="p-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search here"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-4 py-3 bg-gray-100 rounded-full text-sm placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-secondary transition-all"
          />
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className="relative flex justify-around border-b overflow-x-auto">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-medium relative whitespace-nowrap transition-colors duration-300 ${
                activeTab === tab.id
                  ? "text-secondary"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}

          <div
            className="absolute bottom-0 h-0.5 bg-secondary transition-all duration-300 ease-in-out rounded-full"
            style={{
              width: `${100 / tabs.length}%`,
              left: `${(100 / tabs.length) * tabs.findIndex((t) => t.id === activeTab)}%`,
            }}
          />
        </div>
      </div>

      <div className="px-4 space-y-1">
        {activeTab === "suggested" && renderSuggestedUsers()}
        {activeTab === "following" && renderFollowingUsers()}
        {activeTab === "follower" && (
          <p className="text-center text-sm text-gray-500">No users found</p>
        )}
      </div>
    </div>
  );
}

export default CommunitySection;



// import { useEffect, useState } from "react";
// import { apiGET, apiPOST } from "../../utils/apiHelper";
// import { FiUser } from "react-icons/fi";
// import { toast } from "react-toastify";

// function CommunitySection() {
//   const [activeTab, setActiveTab] = useState("nearby");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [nearbyUsers, setNearbyUsers] = useState([]);
//   const [followStates, setFollowStates] = useState({});
//   console.log(followStates);
//   const tabs = [
//     { id: "nearby", label: "Nearby" },
//     { id: "follower", label: "Followers" },
//     { id: "following", label: "Following" },
//   ];


//   const sendFollowRequest = async (id) => {
//     try {
//       const response = await apiPOST('/follow-request/send-follow-request-admin', {
//         followingId: id,
//       });

//       if (response?.status === 201) {
//         toast.success('Request Sent Successfully');
//         fetchNearbyUsers();
//       } else {
//         toast.error(response?.message || 'Something went wrong');
//       }
//     } catch (error) {
//       console.error('Reset password error', error);
//     }
//   };

//   const fetchNearbyUsers = async () => {
//     try {
//       const response = await apiGET("/follow-request/get-near-by-user-admin");
//       if (response?.status === 200 && response?.data?.data) {
//         setNearbyUsers(response.data.data);
//         const initialFollowState = {};
//         response.data.data.forEach((user) => {
//           initialFollowState[user._id] = false;
//         });
//         setFollowStates(initialFollowState);
//       } else {
//         setNearbyUsers([]);
//       }
//     } catch (error) {
//       console.error("Error fetching nearby users:", error);
//     }
//   };

//   useEffect(() => {
//     fetchNearbyUsers();
//   }, []);

//   const handleFollow = (userId) => {
//     setFollowStates((prev) => ({
//       ...prev,
//       [userId]: !prev[userId],
//     }));
//   };

//   const getFilteredNearbyUsers = () => {
//     return nearbyUsers.filter((user) =>
//       (user.username || "").toLowerCase().includes(searchQuery.toLowerCase())
//     );
//   };

//   const renderUsers = () => {
//     if (activeTab !== "nearby") {
//       return <p className="text-center text-sm text-gray-500">No users found</p>;
//     }

//     const filtered = getFilteredNearbyUsers();
//     if (filtered.length === 0) {
//       return <p className="text-center text-sm text-gray-500">No users found</p>;
//     }

//     return filtered.map((user) => (
//       <div key={user._id} className="flex items-center justify-between py-2">
//         <div className="flex items-center space-x-3">
//           {user.profileUrl ? (
//             <img
//               src={user.profileUrl}
//               alt={user.username}
//               className="w-12 h-12 rounded-full object-cover"
//             />
//           ) : (
//             <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
//               <FiUser size={20} />
//             </div>
//           )}
//           <div>
//             <h3 className="font-medium text-gray-900 text-sm">{user.username}</h3>
//             <p className="text-gray-500 text-xs">{user.email}</p>
//           </div>
//         </div>
//         <button
//           onClick={() => sendFollowRequest(user._id)}
//           className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${followStates[user._id]
//             ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
//             : "bg-secondary text-white"
//             }`}
//         >
//           {followStates[user._id] ? "Following" : "Follow"}
//         </button>
//       </div>
//     ));
//   };

//   return (
//     <div className="max-w-[40vw] mx-auto bg-white min-h-screen rounded-lg border my-4">
//       <div className="p-4">
//         <div className="relative">
//           <input
//             type="text"
//             placeholder="Search here"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="w-full pl-4 pr-4 py-3 bg-gray-100 rounded-full text-sm placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-secondary transition-all"
//           />
//         </div>
//       </div>
//       <div className="px-4 mb-4">
//         <div className="relative flex justify-around border-b">
//           {tabs.map((tab, index) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`pb-3 text-sm font-medium relative transition-colors duration-300 ${activeTab === tab.id
//                 ? "text-secondary"
//                 : "text-gray-500 hover:text-gray-700"
//                 }`}
//             >
//               {tab.label}
//             </button>
//           ))}

//           <div
//             className="absolute bottom-0 h-0.5 bg-secondary transition-all duration-300 ease-in-out rounded-full"
//             style={{
//               width: `${100 / tabs.length}%`,
//               left: `${(100 / tabs.length) * tabs.findIndex((t) => t.id === activeTab)}%`,
//             }}
//           />
//         </div>
//       </div>

//       <div className="px-4 space-y-4">{renderUsers()}</div>
//     </div>
//   );
// }

// export default CommunitySection;





// // import { useEffect, useState } from "react";
// // import { apiGET } from "../../utils/apiHelper";
// // import { FiUser } from "react-icons/fi";

// // function CommunitySection() {
// //   const [activeTab, setActiveTab] = useState("nearby");
// //   const [searchQuery, setSearchQuery] = useState("");
// //   const [nearbyUsers, setNearbyUsers] = useState([]);

// //   const tabs = [
// //     { id: "nearby", label: "Nearby" },
// //     { id: "follower", label: "Follower" },
// //     { id: "following", label: "Following" },
// //   ];

// //   const fetchNearbyUsers = async () => {
// //     try {
// //       const response = await apiGET("/follow-request/get-near-by-user-admin");
// //       if (response?.status === 200 && response?.data?.data) {
// //         setNearbyUsers(response.data.data);
// //       } else {
// //         setNearbyUsers([]);
// //       }
// //     } catch (error) {
// //       console.error("Error fetching nearby users:", error);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchNearbyUsers();
// //   }, []);

// //   const getFilteredNearbyUsers = () => {
// //     return nearbyUsers.filter((user) =>
// //       (user.username || "").toLowerCase().includes(searchQuery.toLowerCase())
// //     );
// //   };

// //   const renderUsers = () => {
// //     if (activeTab === "nearby") {
// //       const filtered = getFilteredNearbyUsers();
// //       if (filtered.length === 0) {
// //         return <p className="text-center text-sm text-gray-500">No users found</p>;
// //       }

// //       return filtered.map((user) => (
// //         <div key={user._id} className="flex items-center justify-between py-2">
// //           <div className="flex items-center space-x-3">
// //             {user.profileUrl ? (
// //               <img
// //                 src={user.profileUrl}
// //                 alt={user.username}
// //                 className="w-12 h-12 rounded-full object-cover"
// //               />
// //             ) : (
// //               <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
// //                 <FiUser size={20} />
// //               </div>
// //             )}
// //             <div>
// //               <h3 className="font-medium text-gray-900 text-sm">{user.username}</h3>
// //               <p className="text-gray-500 text-xs">{user.email}</p>
// //             </div>
// //           </div>
// //         </div>
// //       ));
// //     }

// //     // For Follower & Following tabs
// //     return <p className="text-center text-sm text-gray-500">No users found</p>;
// //   };

// //   return (
// //     <div className="max-w-[40vw] mx-auto bg-white min-h-screen rounded-lg border my-4">
// //       <div className="p-4">
// //         <div className="relative">
// //           <input
// //             type="text"
// //             placeholder="Search here"
// //             value={searchQuery}
// //             onChange={(e) => setSearchQuery(e.target.value)}
// //             className="w-full pl-4 pr-4 py-3 bg-gray-100 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-secondary transition-all"
// //           />
// //         </div>
// //       </div>

// //       <div className="px-4 mb-4">
// //         <div className="flex justify-between">
// //           {tabs.map((tab) => (
// //             <button
// //               key={tab.id}
// //               onClick={() => setActiveTab(tab.id)}
// //               className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === tab.id
// //                 ? "text-secondary"
// //                 : "text-gray-500 hover:text-gray-700"
// //                 }`}
// //             >
// //               {tab.label}
// //               {activeTab === tab.id && (
// //                 <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full" />
// //               )}
// //             </button>
// //           ))}
// //         </div>
// //       </div>

// //       <div className="px-4 space-y-4">{renderUsers()}</div>
// //     </div>
// //   );
// // }

// // export default CommunitySection;



// // // import { useEffect, useState } from "react"
// // // import { apiGET } from "../../utils/apiHelper"

// // // function CommunitySection() {
// // //   const [activeTab, setActiveTab] = useState("nearby")
// // //   const [searchQuery, setSearchQuery] = useState("")

// // //   const tabs = [
// // //     { id: "nearby", label: "Nearby" },
// // //     { id: "follower", label: "Follower" },
// // //     { id: "following", label: "Following" },
// // //   ]

// // //   const communityUsers = [
// // //     {
// // //       id: 1,
// // //       name: "Jefferey Williams",
// // //       subtitle: "Love my pet max",
// // //       avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
// // //       isFollowing: false,
// // //     },
// // //     {
// // //       id: 2,
// // //       name: "Jefferey Williams",
// // //       subtitle: "Love my pet max",
// // //       avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
// // //       isFollowing: false,
// // //     },
// // //     {
// // //       id: 3,
// // //       name: "Jefferey Williams",
// // //       subtitle: "Love my pet max",
// // //       avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
// // //       isFollowing: false,
// // //     },
// // //     {
// // //       id: 4,
// // //       name: "Jefferey Williams",
// // //       subtitle: "Love my pet max",
// // //       avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
// // //       isFollowing: false,
// // //     },
// // //     {
// // //       id: 5,
// // //       name: "Jefferey Williams",
// // //       subtitle: "Love my pet max",
// // //       avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
// // //       isFollowing: false,
// // //     },
// // //   ]

// // //   const [users, setUsers] = useState(communityUsers)

// // //   const handleFollow = (userId) => {
// // //     setUsers(users.map((user) => (user.id === userId ? { ...user, isFollowing: !user.isFollowing } : user)))
// // //   }

// // //   const [nearbyUsers, setNearbyUsers] = useState([]);

// // //   console.log(nearbyUsers);

// // //   const fetchData = async () => {
// // //     try {
// // //       const response = await apiGET('/follow-request/get-near-by-user-admin');
// // //       if (response?.status === 200 && response?.data?.data) {
// // //         setNearbyUsers(response.data.data);
// // //       } else {
// // //         setNearbyUsers([]);
// // //       }
// // //     } catch (error) {
// // //       console.error('Error fetching admin profile:', error);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     fetchData();
// // //   }, []);

// // //   return (
// // //     <div className="max-w-[40vw] mx-auto bg-white min-h-screen rounded-lg border my-4">

// // //       <div className="p-4">
// // //         <div className="relative">
// // //           <input
// // //             type="text"
// // //             placeholder="Search here"
// // //             value={searchQuery}
// // //             onChange={(e) => setSearchQuery(e.target.value)}
// // //             className="w-full pl-4 pr-4 py-3 bg-gray-100 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-secondary transition-all"
// // //           />
// // //         </div>
// // //       </div>

// // //       <div className="px-4 mb-4">
// // //         <div className="flex justify-between">
// // //           {tabs.map((tab) => (
// // //             <button
// // //               key={tab.id}
// // //               onClick={() => setActiveTab(tab.id)}
// // //               className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === tab.id ? "text-secondary" : "text-gray-500 hover:text-gray-700"
// // //                 }`}
// // //             >
// // //               {tab.label}
// // //               {activeTab === tab.id && (
// // //                 <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full" />
// // //               )}
// // //             </button>
// // //           ))}
// // //         </div>
// // //       </div>

// // //       <div className="px-4">
// // //         <div className="space-y-4">
// // //           {users
// // //             .filter(
// // //               (user) =>
// // //                 user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
// // //                 user.subtitle.toLowerCase().includes(searchQuery.toLowerCase()),
// // //             )
// // //             .map((user) => (
// // //               <div key={user.id} className="flex items-center justify-between py-2">
// // //                 <div className="flex items-center space-x-3">
// // //                   <img
// // //                     src={user.avatar || "/placeholder.svg"}
// // //                     alt={user.name}
// // //                     className="w-12 h-12 rounded-full object-cover"
// // //                   />
// // //                   <div>
// // //                     <h3 className="font-medium text-gray-900 text-sm">{user.name}</h3>
// // //                     <p className="text-gray-500 text-xs">{user.subtitle}</p>
// // //                   </div>
// // //                 </div>
// // //                 <button
// // //                   onClick={() => handleFollow(user.id)}
// // //                   className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${user.isFollowing
// // //                     ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
// // //                     : "bg-secondary text-white"
// // //                     }`}
// // //                 >
// // //                   {user.isFollowing ? "Following" : "Follow"}
// // //                 </button>
// // //               </div>
// // //             ))}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   )
// // // }

// // // export default CommunitySection