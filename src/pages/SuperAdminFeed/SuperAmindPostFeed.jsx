import React, { useEffect, useState } from "react";
import { apiGET } from "../../utils/apiHelper";
import { FaHeart, FaRegHeart, FaComment, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const SuperAdminPostFeed = () => {
    const [postList, setPostList] = useState([]);

    const getSuperAdminFeed = async () => {
        try {
            const response = await apiGET(`/posts/super-admin-feed`);
            if (response.status === 200) {
                setPostList(response?.data?.data?.data || []);
            }
        } catch (error) {
            console.error("Error fetching feed:", error.message);
        }
    };

    useEffect(() => {
        getSuperAdminFeed();
    }, []);

    return (
        <div className="p-4 space-y-6 max-w-xl mx-auto">
            {postList.map((post, index) => (
                <PostCard key={index} post={post} />
            ))}
        </div>
    );
};

const PostCard = ({ post }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const nextImage = () => {
        if (currentImageIndex < post?.images?.length - 1) {
            setCurrentImageIndex(currentImageIndex + 1);
        }
    };

    const prevImage = () => {
        if (currentImageIndex > 0) {
            setCurrentImageIndex(currentImageIndex - 1);
        }
    };

    return (
        <div className="bg-white shadow-md rounded-xl overflow-hidden border border-gray-100">
            {/* User Info */}
            <div className="flex items-center gap-3 p-4">
                <img
                    src={post.user?.profileUrl || "/default-profile.png"}
                    alt="user"
                    className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                    <h3 className="font-medium text-gray-800">
                        {post.user?.username || `${post.user?.firstName || ""} ${post.user?.surName || ""}`}
                    </h3>
                </div>
            </div>
            <div>{post?.caption}</div>
            {/* Post Content */}
            {post.postType === "text" && (
                <div className="p-4 text-gray-800 whitespace-pre-wrap">{post.content}</div>
            )}

            {post.postType === "image" && post?.images?.length > 0 && (
                <div className="relative">
                    <img
                        src={post?.images[currentImageIndex]}
                        alt={`Post image ${currentImageIndex + 1}`}
                        className="w-full object-cover max-h-[480px]"
                    />
                    {post?.images?.length > 1 && (
                        <>
                            <button
                                onClick={prevImage}
                                className="absolute top-1/2 left-3 transform -translate-y-1/2 bg-white rounded-full p-1 shadow-md"
                                disabled={currentImageIndex === 0}
                            >
                                <FaChevronLeft />
                            </button>
                            <button
                                onClick={nextImage}
                                className="absolute top-1/2 right-3 transform -translate-y-1/2 bg-white rounded-full p-1 shadow-md"
                                disabled={currentImageIndex === post?.images?.length - 1}
                            >
                                <FaChevronRight />
                            </button>
                        </>
                    )}
                </div>
            )}

            {post?.postType === "video" && (
                <video controls className="w-full max-h-[480px] rounded-lg">
                    <source src={post?.images[0]} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            )}

            {/* Like & Comment Buttons */}
            <div className="flex items-center justify-between px-4 py-2 border-t">
                <button className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition">
                    <FaRegHeart />
                    <span>Like</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition">
                    <FaComment />
                    <span>Comment</span>
                </button>
            </div>
        </div>
    );
};

export default SuperAdminPostFeed;
