"use client"

import { useEffect, useRef, useState } from "react"
import { FcShare } from "react-icons/fc";
import { FaRegComment } from "react-icons/fa";
import { HiOutlinePhotograph, HiOutlineVideoCamera, HiOutlineLocationMarker, HiChevronDown } from "react-icons/hi"

const mockPosts = [
  {
    id: 1,
    user: {
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
      username: "@sarah_j",
    },
    content:
      "Just finished an amazing hike in the mountains! The view was absolutely breathtaking. Nothing beats connecting with nature to clear your mind. 🏔️",
    images: ["https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"],
    location: "Rocky Mountain National Park",
    tags: ["nature", "hiking", "mountains"],
    privacy: "public",
    timestamp: "2 hours ago",
    likes: 24,
    comments: 5,
    shares: 2,
    isLiked: false,
  },
  {
    id: 2,
    user: {
      name: "Mike Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      username: "@mike_c",
    },
    content:
      "Trying out a new recipe for homemade pasta tonight! Cooking has become my new favorite hobby during weekends. Who else loves experimenting in the kitchen?",
    images: [
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1563379091339-03246963d073?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1516685018646-549198525c1b?w=600&h=400&fit=crop",
    ],
    location: "Home Kitchen",
    tags: ["cooking", "pasta", "homemade"],
    privacy: "friends-only",
    timestamp: "4 hours ago",
    likes: 18,
    comments: 8,
    shares: 1,
    isLiked: true,
  },
]

function ImageCarousel({ images, onRemove = null, showRemoveButton = false }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const goToImage = (index) => {
    setCurrentIndex(index)
  }

  if (!images || images.length === 0) return null

  return (
    <div className="relative">
      <div className="w-full max-h-96 overflow-hidden rounded-lg">
        <img
          src={images[currentIndex] || "/placeholder.svg"}
          alt={`Image ${currentIndex + 1}`}
          className="w-full h-full object-cover"
        />
      </div>

      {showRemoveButton && onRemove && (
        <button
          onClick={() => onRemove(currentIndex)}
          className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full shadow-lg transition-colors"
        >
          <span className="text-xs">✕</span>
        </button>
      )}

      {images.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full transition-all"
          >
            <span className="text-sm">←</span>
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full transition-all"
          >
            <span className="text-sm">→</span>
          </button>
        </>
      )}

      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? "bg-white" : "bg-white bg-opacity-50"
              }`}
            />
          ))}
        </div>
      )}

      {images.length > 1 && (
        <div className="absolute top-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full text-xs">
          {currentIndex + 1} / {images.length}
        </div>
      )}
    </div>
  )
}

function CameraCapture({ onCapture, onClose }) {
  const webcamRef = useRef(null)

  const capture = () => {
    const placeholderImage = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
    onCapture(placeholderImage)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold mb-4 text-center">Take a Photo</h3>
        <div className="bg-gray-200 rounded-lg w-full h-48 flex items-center justify-center">
          <div className="text-gray-400 text-3xl">📷</div>
        </div>
        <div className="flex justify-center gap-3 mt-4">
          <button
            onClick={capture}
            className="bg-secondary2 text-white px-6 py-2 rounded-full font-medium transition-colors"
          >
            Capture
          </button>
          <button
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

function PostCard({ post, onLike, onComment, onShare }) {
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [comments, setComments] = useState([
    { id: 1, user: "Alex Smith", text: "Amazing photo!", timestamp: "1h" },
    { id: 2, user: "Lisa Brown", text: "Looks incredible! ", timestamp: "45m" },
  ])

  const getPrivacyIcon = () => {
    switch (post.privacy) {
      case "public":
        return <span className="text-gray-400 text-xs"></span>
      case "friends-only":
        return <span className="text-gray-400 text-xs"></span>
      case "private":
        return <span className="text-gray-400 text-xs"></span>
      default:
        return <span className="text-gray-400 text-xs"></span>
    }
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        user: "You",
        text: newComment,
        timestamp: "now",
      }
      setComments([...comments, comment])
      setNewComment("")
      onComment(post.id)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg mb-4 overflow-hidden">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img src={post.user.avatar || "/placeholder.svg"} alt={post.user.name} className="w-10 h-10 rounded-full" />
          <div>
            <h3 className="font-semibold text-gray-900">{post.user.name}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>{post.timestamp}</span>
              <span>•</span>
              {getPrivacyIcon()}
            </div>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <span className="text-lg">⋯</span>
        </button>
      </div>

      <div className="px-4 pb-3">
        <p className="text-gray-800 mb-3">{post.content}</p>
        {post.location && (
          <div className="flex items-center space-x-1 text-sm text-gray-500 mb-2">
            <span className="text-xs">📍</span>
            <span>{post.location}</span>
          </div>
        )}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {post.tags.map((tag, index) => (
              <span key={index} className="text-blue-500 text-sm">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {post.images && post.images.length > 0 && (
        <div className="w-full">
          <ImageCarousel images={post.images} />
        </div>
      )}

      <div className="px-4 py-2 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>{post.likes} likes</span>
          <div className="flex space-x-4">
            <span>{post.comments} comments</span>
            <span>{post.shares} shares</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onLike(post.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              post.isLiked ? "text-red-500 bg-red-50 hover:bg-red-100" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <span className={`text-lg ${post.isLiked ? "text-red-400" : ""}`}>{post.isLiked ? "❤️" : "🤍"}</span>
            <span>Like</span>
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <span className="text-lg"><FaRegComment /></span>
            <span>Comment</span>
          </button>
          <button
            onClick={() => onShare(post.id)}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <span className="text-lg"><FcShare /></span>
            <span>Share</span>
          </button>
        </div>
      </div>

      {showComments && (
        <div className="border-t border-gray-100 p-4">
          <div className="space-y-3 mb-4">
            {comments.map((comment) => (
              <div key={comment.id} className="flex space-x-3">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-gray-600">{comment.user.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-lg px-3 py-2">
                    <p className="font-medium text-sm text-gray-800">{comment.user}</p>
                    <p className="text-sm text-gray-700">{comment.text}</p>
                  </div>
                  <span className="text-xs text-gray-500 mt-1">{comment.timestamp}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex space-x-3">
            <div className="w-8 h-8 bg-secondary2 rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-white">You</span>
            </div>
            <div className="flex-1 flex space-x-2">
              <input
                type="text"
                placeholder="Write a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddComment()}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleAddComment}
                className="p-2 bg-secondary2 text-white rounded-full transition-colors"
              >
                <span className="text-xs ">Post</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Post() {
  const [caption, setCaption] = useState("")
  const [images, setImages] = useState([])
  const [privacy, setPrivacy] = useState("followers-only")
  const [location, setLocation] = useState("")
  const [tags, setTags] = useState("")
  const [showCamera, setShowCamera] = useState(false)
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false)
  const [posts, setPosts] = useState(mockPosts)
  const [showCreatePost, setShowCreatePost] = useState(false)

  const statusOptions = ["Public", "Followers Only", "Private"]

  const handleMultipleFileChange = (e) => {
    const files = Array.from(e.target.files)
    const maxFiles = 10 

    if (files.length + images.length > maxFiles) {
      alert(`You can only upload up to ${maxFiles} images`)
      return
    }

    const newImages = files.map((file) => URL.createObjectURL(file))
    setImages((prevImages) => [...prevImages, ...newImages])
  }

  const handleCameraCapture = (imageUrl) => {
    if (images.length >= 10) {
      alert("You can only upload up to 10 images")
      return
    }
    setImages((prevImages) => [...prevImages, imageUrl])
  }

  const handleRemoveImage = (index) => {
    setImages((prevImages) => prevImages.filter((_, i) => i !== index))
  }

  const handleRemoveAllImages = () => {
    setImages([])
  }

  const handlePost = () => {
    if (caption.trim() || images.length > 0) {
      const newPost = {
        id: posts.length + 1,
        user: {
          name: "You",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
          username: "@you",
        },
        content: caption,
        images: images.length > 0 ? images : null,
        location: location,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t),
        privacy: privacy,
        timestamp: "now",
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
      }

      setPosts([newPost, ...posts])

      setCaption("")
      setImages([])
      setLocation("")
      setTags("")
      setPrivacy("followers-only")
      setShowCreatePost(false)

      alert("Post created successfully!")
    }
  }

  const handleLike = (postId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post,
      ),
    )
  }

  const handleComment = (postId) => {
    setPosts(posts.map((post) => (post.id === postId ? { ...post, comments: post.comments + 1 } : post)))
  }

  const handleShare = (postId) => {
    setPosts(posts.map((post) => (post.id === postId ? { ...post, shares: post.shares + 1 } : post)))
    alert("Post shared!")
  }

  const statusRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (statusRef.current && !statusRef.current.contains(event.target)) {
        setStatusDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div className="max-w-2xl mx-auto bg-gray-50 min-h-screen">
      <div className="p-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">You</h3>
                <div className="relative">
                  <button
                    onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                    className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-800"
                  >
                    <span className="capitalize">{privacy.replace("-", " ")}</span>
                    <HiChevronDown className="w-4 h-4" />
                  </button>
                  {statusDropdownOpen && (
                    <div className="absolute z-30 left-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg min-w-[140px]">
                      {statusOptions.map((status) => (
                        <button
                          key={status}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg"
                          onClick={() => {
                            setPrivacy(status.toLowerCase().replace(" ", "-"))
                            setStatusDropdownOpen(false)
                          }}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="What do you want to talk about ?"
              className="w-full text-lg text-gray-700 placeholder-gray-500 border-none outline-none resize-none min-h-[60px] bg-transparent"
              rows={3}
            />
          </div>

          {images.length > 0 && (
            <div className="mb-4">
              <ImageCarousel images={images} onRemove={handleRemoveImage} showRemoveButton={true} />
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm text-gray-500">
                  {images.length} image{images.length !== 1 ? "s" : ""} selected
                </span>
                <button onClick={handleRemoveAllImages} className="text-red-500 hover:text-red-700 text-sm">
                  Remove All
                </button>
              </div>
            </div>
          )}

          {location && (
            <div className="mb-4 flex items-center gap-2 text-gray-600">
              <HiOutlineLocationMarker className="w-4 h-4" />
              <span className="text-sm">{location}</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <label className="cursor-pointer p-2 hover:bg-gray-100 rounded-full transition-colors">
                <HiOutlinePhotograph className="w-5 h-5 text-gray-600" />
                <input type="file" accept="image/*" multiple onChange={handleMultipleFileChange} className="hidden" />
              </label>
              <button
                onClick={() => setShowCamera(true)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <HiOutlineVideoCamera className="w-5 h-5 text-gray-600" />
              </button>
              <button
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                onClick={() => {
                  const newLocation = prompt("Add location:")
                  if (newLocation) setLocation(newLocation)
                }}
              >
                <HiOutlineLocationMarker className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              
              <button
                onClick={handlePost}
                disabled={!caption.trim() && images.length === 0}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  caption.trim() || images.length > 0
                    ? "bg-teal-500 hover:bg-teal-600 text-white"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                Post
              </button>
            </div>
          </div>


          {images.length > 0 && (
            <div className="text-xs text-gray-500 text-center mt-2">{images.length}/10 images uploaded</div>
          )}
        </div>
      </div>

      <div className="p-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} onLike={handleLike} onComment={handleComment} onShare={handleShare} />
        ))}
      </div>

      {showCamera && <CameraCapture onCapture={handleCameraCapture} onClose={() => setShowCamera(false)} />}
    </div>
  )
}

export default Post
