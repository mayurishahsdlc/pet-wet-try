import React, { useEffect, useState, useRef, useCallback } from "react";
import CreatePostCard from "./CreatePostCard";
import { apiGET, apiPOST } from "../../utils/apiHelper";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { FaUserCircle } from "react-icons/fa";
import { GoDotFill } from "react-icons/go";
import { BiComment, BiSend } from "react-icons/bi";
import { formatDistanceToNow } from "date-fns";
import { useSelector } from "react-redux";
import { FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";

const FeedSection = () => {
    const [feed, setFeed] = useState([]);
    const [carouselIndex, setCarouselIndex] = useState({});
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const loaderRef = useRef(null);
    const [likedPosts, setLikedPosts] = useState({});

    const { user } = useSelector((state) => state.auth);

    // New states for comments
    const [showComments, setShowComments] = useState({});
    const [postComments, setPostComments] = useState({});
    const [newComment, setNewComment] = useState({});
    const [loadingComments, setLoadingComments] = useState({});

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

    // New function to toggle comments visibility
    const handleToggleComments = async (postId) => {
        setShowComments(prev => ({ ...prev, [postId]: !prev[postId] }));

        // Load comments if not already loaded
        if (!postComments[postId] && !showComments[postId]) {
            await loadComments(postId);
        }
    };

    // New function to load comments
    const loadComments = async (postId) => {
        try {
            setLoadingComments(prev => ({ ...prev, [postId]: true }));
            const response = await apiGET(`/comment/get-all-comment-admin/${postId}`);

            if (response.status === 200) {
                setPostComments(prev => ({
                    ...prev,
                    [postId]: response.data.data || []
                }));
            }
        } catch (error) {
            console.error("Error loading comments:", error);
            toast.error("Failed to load comments");
        } finally {
            setLoadingComments(prev => ({ ...prev, [postId]: false }));
        }
    };

    // New function to add comment
    const handleAddComment = async (postId) => {
        const commentText = newComment[postId]?.trim();
        if (!commentText) return;

        try {
            const payload = {
                postId,
                comment: commentText,
                entityType: "image"
            };

            const response = await apiPOST("/comment/add-comment-admin", payload);
            console.log(" response from add comment API", response);


            if (response?.status === 201) {
                // Add new comment to the list
                setPostComments(prev => ({
                    ...prev,
                    [postId]: [response.data.data, ...(prev[postId] || [])]
                }));

                // Update comment count in feed
                setFeed(prevFeed =>
                    prevFeed.map(item =>
                        item._id === postId
                            ? { ...item, comments: item.comments + 1 }
                            : item
                    )
                );

                // Clear input
                setNewComment(prev => ({ ...prev, [postId]: "" }));
            } else {
                toast.error(response?.message || "Failed to add comment");
            }
        } catch (error) {
            console.error("Error adding comment:", error);
            toast.error("Failed to add comment");
        }
    };

    const handleDelete = async (commentId, postId) => {
        try {
            const response = await apiPOST(`/comment/delete-comment-admin/${commentId}`, {postId});
            console.log("response from delete comment API", response);

            if (response?.status === 201) {
                setPostComments(prev => ({
                    ...prev,
                    [postId]: prev[postId]?.filter(comment => comment._id !== commentId) || []
                }));

                setFeed(prevFeed =>
                    prevFeed.map(item =>
                        item._id === postId
                            ? { ...item, comments: Math.max(0, item.comments - 1) }
                            : item
                    )
                );

            } else {
                toast.error(response?.message || "Failed to delete comment");
            }
        } catch (error) {
            console.error("Error deleting comment:", error);
            toast.error("Failed to delete comment");
        }
    };

    const getFeed = async (currentPage = 1) => {
        try {
            const response = await apiGET(`/posts/admin-feed?page=${currentPage}&limit=10`);
            if (response.status === 200) {
                const newData = response.data.data.data;

                setFeed(prev => [...prev, ...newData]);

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

                        <div className="flex  items-center mt-4 text-sm text-gray-500">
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

                                {/* New Comment Button */}
                                <button
                                    onClick={() => handleToggleComments(post._id)}
                                    className="text-2xl transition-transform duration-200 active:scale-110"
                                >
                                    <BiComment className="text-gray-700 hover:text-secondary2" />
                                </button>
                                <button
                                    onClick={() => handleToggleComments(post._id)}
                                    className="text-sm text-gray-500"
                                >
                                    {post.comments} comments
                                </button>
                            </div>

                        </div>

                        {/* Comments Section */}
                        {showComments[post._id] && (
                            <div className="mt-4 border-t pt-4">
                                {/* Add Comment Input */}
                                <div className="flex items-center space-x-2 mb-4">
                                    <FaUserCircle className="w-8 h-8 text-gray-400 flex-shrink-0" />
                                    <div className="flex-1 flex items-center space-x-2">
                                        <input
                                            type="text"
                                            placeholder="Write a comment..."
                                            value={newComment[post._id] || ""}
                                            onChange={(e) => setNewComment(prev => ({
                                                ...prev,
                                                [post._id]: e.target.value
                                            }))}
                                            onKeyPress={(e) => {
                                                if (e.key === 'Enter') {
                                                    handleAddComment(post._id);
                                                }
                                            }}
                                            className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-secondary2"
                                        />
                                        <button
                                            onClick={() => handleAddComment(post._id)}
                                            disabled={!newComment[post._id]?.trim()}
                                            className="text-secondary2 hover:text-secondary2 disabled:text-gray-400 transition-colors"
                                        >
                                            <BiSend className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>

                                {/* Comments List */}
                                {loadingComments[post._id] ? (
                                    <div className="flex justify-center py-4">
                                        <div className="text-gray-500">Loading comments...</div>
                                    </div>
                                ) : (
                                    <div className="space-y-3 max-h-96 overflow-y-auto">
                                        {postComments[post._id]?.length > 0 ? (
                                            postComments[post._id].map((comment) => (
                                                <div key={comment._id} className="flex items-start space-x-3">
                                                    {/* Updated profile picture logic */}
                                                    {comment?.profileUrl ? (
                                                        <img
                                                            src={comment.profileUrl}
                                                            alt={comment?.username || "User"}
                                                            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                                                        />
                                                    ) : (
                                                        <FaUserCircle className="w-8 h-8 text-gray-400 flex-shrink-0" />
                                                    )}
                                                    <div className="flex-1">
                                                        <div className="bg-gray-100 rounded-lg px-3 py-2">
                                                            <div className="flex items-center space-x-2 mb-1">
                                                                <span className="font-semibold text-sm text-gray-900">
                                                                    {comment?.username}
                                                                </span>
                                                                <span className="text-xs text-gray-500">
                                                                    {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-start justify-between">
                                                                <p className="text-sm text-gray-800 flex-1">{comment.comment}</p>
                                                                {user?._id === comment.userId && (
                                                                    <button
                                                                        className="flex items-center text-red-500 ml-2 hover:text-red-700 flex-shrink-0"
                                                                        onClick={() => handleDelete(comment._id, post._id)}
                                                                    >
                                                                        <FiTrash2 size={16} />
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center text-gray-500 py-4">
                                                No comments yet. Be the first to comment!
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default FeedSection;