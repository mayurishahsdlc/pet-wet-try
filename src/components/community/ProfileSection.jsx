import { useEffect, useState } from "react"
import { IoCameraReverseOutline } from "react-icons/io5"
import { apiPOST } from "../../utils/apiHelper";
import { useSelector } from "react-redux";
import { formatDistanceToNow } from "date-fns";

function ProfileSection() {

  const { user } = useSelector((state) => state.auth);
  const [activeFilter, setActiveFilter] = useState("all");

  const [profileDetails, setProfileDetails] = useState([]);

  const getProfile = async () => {
    try {
      const response = await apiPOST("/follow-request/get-User-Profile-by-id-admin", {
        userId: user?._id
      });

      if (response.status === 200) {
        setProfileDetails(response?.data?.data);
      }
    } catch (error) {
      console.error("Error fetching file details:", error.message);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  const filteredPosts = Array.isArray(profileDetails?.allPost)
    ? profileDetails.allPost.filter((post) => {
      const media = post?.images?.[0];

      if (activeFilter === "photo") return media?.content === "image";
      if (activeFilter === "video") return media?.content === "video";

      return (media?.url || post.caption);
    })
    : [];


  return (
    <div className="mx-4 bg-white min-h-screen my-4 border rounded-lg">
      <div className="px-6 py-8 text-center">
        <div className="relative inline-block mb-4">
          <div className="w-30 h-30 rounded-ful p-1">
            <img
              src={profileDetails?.userInfo?.profileUrl}
              alt="Profile"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          {/* <button className="absolute bottom-0 right-2 w-7 h-7 bg-secondary rounded-full flex items-center justify-center shadow-lg">
            <IoCameraReverseOutline className="w-4 h-4 text-white" />
          </button> */}
        </div>

        <h1 className="text-xl font-semibold text-gblack mb-1">{profileDetails?.userInfo?.surName} {profileDetails?.userInfo?.firstName}</h1>
        <p className="text-gray-500 text-sm mb-6">{profileDetails?.userInfo?.email}</p>

        <div className="flex justify-center space-x-18 mb-2">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{profileDetails?.post || 0}</p>
            <p className="text-sm text-gray-500">Posts</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{profileDetails?.follower || 0}</p>
            <p className="text-sm text-gray-500">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{profileDetails?.following || 0}</p>
            <p className="text-sm text-gray-500">Following</p>
          </div>
        </div>

        {/* <button className="w-full bg-secondary text-white py-3 rounded-xl font-medium mb-8 transition-colors">
          Follow
        </button> */}
      </div>

      {/* Filter Buttons */}
      <div className="px-6 mb-4">
        <div className="flex justify-around border-b border-gray-100">
          {["all", "photo", "video"].map((type) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`pb-3 ${activeFilter === type
                ? "text-gray-900 border-b-2 border-secondary3 font-medium"
                : "text-gray-400"
                }`}
            >
              {type === "all" ? "All" : type === "photo" ? "Photos" : "Videos"}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      <div className="px-4">
        {filteredPosts.length === 0 ? (
          <p className="text-center text-gray-400 py-8">No posts available.</p>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {filteredPosts.map((post) => {
              const media = post?.images?.[0];
              return (
                <div key={post._id} className="w-full border rounded overflow-hidden">
                 
                  <div className="h-48 bg-gray-100 flex items-center justify-center">
                    {post?.images?.[0]?.url ? (
                      post.images[0].content === "video" ? (
                        <video
                          src={post.images[0].url}
                          controls
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={post.images[0].url}
                          alt={post.images[0].content}
                          className="w-full h-full object-cover"
                        />
                      )
                    ) : (
                      <span className="text-gray-400 text-sm">No media</span>
                    )}
                  </div>

                  <div className="p-2">
                    <h3 className="text-sm font-semibold text-gray-900">
                      {post.caption || "No caption"}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProfileSection