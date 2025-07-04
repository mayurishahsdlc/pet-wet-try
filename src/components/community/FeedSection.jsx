import React, { useEffect, useState } from "react";
import CreatePostCard from "./CreatePostCard";
import { apiGET } from "../../utils/apiHelper";

const FeedSection = () => {
    const [feed, setFeed] = useState([]);
    const [carouselIndex, setCarouselIndex] = useState({});

    const getFeed = async () => {
        try {
            const response = await apiGET("/posts/admin-feed");
            if (response.status === 200) {
                setFeed(response.data.data.data);
            }
        } catch (error) {
            console.error("Error fetching file details:", error.message);
        }
    };

    useEffect(() => {
        getFeed();
    }, []);

    const handleNext = (postId, length) => {
        setCarouselIndex((prev) => {
            const current = prev[postId] ?? 0;
            return {
                ...prev,
                [postId]: (current + 1) % length,
            };
        });
    };

    const handlePrev = (postId, length) => {
        setCarouselIndex((prev) => {
            const current = prev[postId] ?? 0;
            return {
                ...prev,
                [postId]: (current - 1 + length) % length,
            };
        });
    };


    return (
        <div className="p-4 space-y-4">
            <CreatePostCard onPost={getFeed} />

            {feed.map((post, idx) => {
                const currentIdx = carouselIndex[post._id] || 0;
                const media = post?.images?.[currentIdx];

                return (
                    <div key={idx} className="bg-white p-4 rounded-lg shadow">
                        <div className="flex items-center space-x-3 mb-2">
                            <img
                                src={post?.user?.profileUrl || "/placeholder.svg"}
                                alt={post?.user?.firstName}
                                className="w-10 h-10 rounded-full"
                            />
                            <div>
                                <h3 className="font-semibold text-gray-900">
                                    {post?.user?.firstName} {post?.user?.surName}
                                </h3>
                                <p className="text-sm text-gray-500">@{post?.user?.username}</p>
                            </div>
                        </div>

                        <p className="text-gray-800 font-medium mb-2">{post.caption}</p>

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

                        <div className="flex justify-between mt-3 text-sm text-gray-500">
                            <span>{post.likes} likes</span>
                            <span>{post.comments} comments</span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default FeedSection;