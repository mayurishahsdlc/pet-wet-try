import React, { useEffect, useState, useRef, useCallback } from "react";
import CreatePostCard from "./CreatePostCard";
import { apiGET, apiPOST } from "../../utils/apiHelper";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { FaUserCircle } from "react-icons/fa";
import { GoDotFill } from "react-icons/go";
import { formatDistanceToNow } from "date-fns";

const FeedSection = () => {
    const [feed, setFeed] = useState([]);
    const [carouselIndex, setCarouselIndex] = useState({});
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const loaderRef = useRef(null);
    const [likedPosts, setLikedPosts] = useState({});

    const handleToggleLikePost = async (postId, index) => {
        try {
            const payload = {
                postId,
                entityType: "image",
            };

            const response = await apiPOST("/like/add-like-admin", payload);

            if (response?.status === 201) {
                setFeed(prevFeed =>
                    prevFeed.map((item, idx) =>
                        idx === index
                            ? {
                                ...item,
                                likes: likedPosts[postId]
                                    ? item.likes - 1 // Unlike
                                    : item.likes + 1 // Like
                            }
                            : item
                    )
                );

                // Toggle like state
                setLikedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));
            } else {
                toast.error(response?.message || "Failed to like/unlike post");
            }
        } catch (err) {
            console.error("Error toggling like:", err);
            toast.error("An error occurred. Try again.");
        }
    };

    const getFeed = async (currentPage = 1) => {
        try {
            const response = await apiGET(`/posts/admin-feed?page=${currentPage}&limit=10`);
            if (response.status === 200) {
                const newData = response.data.data.data;

                // Update feed
                setFeed(prev => [...prev, ...newData]);

                // Set likedPosts map
                const likedMap = {};
                newData.forEach(post => {
                    likedMap[post._id] = post.isLiked;
                });
                setLikedPosts(prev => ({ ...prev, ...likedMap }));

                setHasMore(response.data.data.totalPages > currentPage);
            }
        } catch (error) {
            console.error("Error fetching feed:", error.message);
        }
    };


    useEffect(() => {
        getFeed(page);
    }, [page]);

    // Intersection Observer for Lazy Loading
    const observer = useRef();
    const lastFeedRef = useCallback(
        node => {
            if (observer.current) observer.current.disconnect();
            observer.current = new IntersectionObserver(entries => {
                if (entries[0].isIntersecting && hasMore) {
                    setPage(prev => prev + 1);
                }
            });
            if (node) observer.current.observe(node);
        },
        [hasMore]
    );

    const handleNext = (postId, length) => {
        setCarouselIndex(prev => ({
            ...prev,
            [postId]: (prev[postId] ?? 0 + 1) % length,
        }));
    };

    const handlePrev = (postId, length) => {
        setCarouselIndex(prev => ({
            ...prev,
            [postId]: (prev[postId] ?? 0 - 1 + length) % length,
        }));
    };

    return (
        <div className="p-4 space-y-4">
            <CreatePostCard onPost={() => {
                setFeed([]); setPage(1); setHasMore(true);
                getFeed(1);
            }} />

            {feed.map((post, idx) => {
                const currentIdx = carouselIndex[post._id] || 0;
                const media = post?.images?.[currentIdx];
                const isLast = idx === feed.length - 1;

                return (
                    <div
                        key={post._id}
                        ref={isLast ? lastFeedRef : null}
                        className="bg-white p-4 rounded-lg shadow"
                    >
                        <div className="flex items-center space-x-3 mb-2">
                            {post?.user?.profileUrl ? (
                                <img
                                    src={post.user.profileUrl}
                                    alt={post?.user?.firstName || "User"}
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                            ) : (
                                <FaUserCircle className="w-10 h-10 text-gray-400" />
                            )}

                            <div>
                                <h3 className="font-semibold text-gray-900">
                                    {post?.user?.firstName} {post?.user?.surName}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    @{post?.user?.username || "clinic_admin"}
                                </p>
                            </div>
                            <div className="flex justify-center items-center gap-2">
                                <GoDotFill className="text-[0.5rem] text-gray-500" />
                                <p className="text-xs text-gray-500">
                                    {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                                </p>
                            </div>
                        </div>

                        {post.caption && (
                            <p className="text-gray-800 font-medium mb-2">{post.caption}</p>
                        )}

                        {post?.images?.length > 0 && media && (
                            <div className="relative w-full h-96 rounded-lg overflow-hidden">
                                {media.content === "video" ? (
                                    <video
                                        src={media.url}
                                        controls
                                        className="w-full h-full object-contain rounded-lg"
                                    />
                                ) : (
                                    <img
                                        src={media.url}
                                        alt="Uploaded"
                                        className="w-full h-full object-contain rounded-lg"
                                    />
                                )}

                                {post.images.length > 1 && (
                                    <>
                                        <button
                                            onClick={() => handlePrev(post._id, post.images.length)}
                                            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full"
                                        >
                                            ←
                                        </button>
                                        <button
                                            onClick={() => handleNext(post._id, post.images.length)}
                                            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full"
                                        >
                                            →
                                        </button>
                                    </>
                                )}

                                {post.images.length > 1 && (
                                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                                        {post.images.map((_, i) => (
                                            <span
                                                key={i}
                                                className={`w-2 h-2 rounded-full ${i === currentIdx ? "bg-white" : "bg-white/50"}`}
                                            ></span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                            <div className="flex gap-4 mt-3">
                                <button
                                    onClick={() => handleToggleLikePost(post._id, idx)}
                                    className="text-2xl transition-transform duration-200 active:scale-110"
                                >
                                    {likedPosts[post._id] ? (
                                        <AiFillHeart className="text-red-500" />
                                    ) : (
                                        <AiOutlineHeart className="text-gray-700 hover:text-red-500" />
                                    )}
                                </button>
                                <span className="text-sm text-gray-500">{post.likes} likes</span>
                            </div>
                            <span>{post.comments} comments</span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default FeedSection;