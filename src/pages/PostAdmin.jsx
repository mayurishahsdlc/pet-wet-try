"use client"

import { useEffect, useRef, useState } from "react"
import { FcShare } from "react-icons/fc"
import { FaRegComment } from "react-icons/fa"
import { HiOutlinePhotograph, HiOutlineVideoCamera, HiOutlineLocationMarker, HiChevronDown } from "react-icons/hi"
import { FiUser, FiHome, FiUsers } from "react-icons/fi"
import { IoCameraReverseOutline } from "react-icons/io5"
import { FiMoreHorizontal } from "react-icons/fi"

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
            className="bg-teal-500 text-white px-6 py-2 rounded-lg font-medium transition-colors hover:bg-teal-600"
          >
            Capture
          </button>
          <button
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium transition-colors"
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
    <div className="bg-white border border-gray-100 rounded-lg mb-6 overflow-hidden">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img src={post.user.avatar || "/placeholder.svg"} alt={post.user.name} className="w-10 h-10 rounded-full" />
          <div>
            <h3 className="font-semibold text-gray-900">{post.user.name}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>{post.timestamp}</span>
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
            <HiOutlineLocationMarker className="w-4 h-4" />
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
            <FaRegComment className="w-4 h-4" />
            <span>Comment</span>
          </button>
          <button
            onClick={() => onShare(post.id)}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <FcShare className="w-4 h-4" />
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
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-secondary2"
              />
              <button
                onClick={handleAddComment}
                className="px-4 py-2 bg-secondary2 text-white rounded-lg transition-colors hover:bg-teal-600 text-sm"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ProfileSection() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    location: "New York, NY",
    bio: "Passionate about technology, photography, and connecting with people. Love sharing moments and experiences through social media.",
    joinDate: "January 2023",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  })

  const handleSave = () => {
    setIsEditing(false)
  }

  return (
    <div className="max-w-[80vh] mx-auto bg-white min-h-screen mt-4">
      <div className="px-6 py-8 text-center">
        <div className="relative inline-block mb-4">
          <div className="w-30 h-30 rounded-ful p-1">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
              alt="Profile"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <button className="absolute bottom-0 right-2 w-7 h-7 bg-secondary rounded-full flex items-center justify-center shadow-lg">
            <IoCameraReverseOutline className="w-4 h-4 text-white" />
          </button>
        </div>

        <h1 className="text-xl font-semibold text-gblack mb-1">Executive Admin</h1>
        <p className="text-gray-500 text-sm mb-6">executiveadmin@gmail.com</p>

        <div className="flex justify-center space-x-18 mb-8">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">110</p>
            <p className="text-sm text-gray-500">Post</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">800</p>
            <p className="text-sm text-gray-500">Follower</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">110</p>
            <p className="text-sm text-gray-500">Following</p>
          </div>
        </div>

        <button className="w-full bg-secondary text-white py-3 rounded-xl font-medium mb-8 transition-colors">
          Follow
        </button>
      </div>

      <div className="px-6 mb-4">
        <div className="flex justify-between border-b border-gray-100">
          <button className="pb-3 text-gray-900 border-b-2 border-secondary3 font-medium">All</button>
          <button className="pb-3 text-gray-400">Photo</button>
          <button className="pb-3 text-gray-400">Video</button>
          <button className="pb-3 text-gray-400">Location</button>
        </div>
      </div>

      <div className="px-4">
        <div className="grid grid-cols-2 gap-2"></div>
      </div>
    </div>
  )
}

function FeedSection() {
  const [caption, setCaption] = useState("")
  const [images, setImages] = useState([])
  const [privacy, setPrivacy] = useState("followers-only")
  const [location, setLocation] = useState("")
  const [showCamera, setShowCamera] = useState(false)
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false)
  const [posts, setPosts] = useState(mockPosts)
  const [searchQuery, setSearchQuery] = useState("")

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
        tags: [],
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
      setPrivacy("followers-only")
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
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-4 py-3 bg-gray-100 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-secondary transition-all"
            />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-400 p-6 shadow-sm mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-black">John Doe</h3>
                <div className="relative" ref={statusRef}>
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
              placeholder="What do you want to talk about?"
              className="w-full pl-13 text-base text-gray-700 placeholder-gray-500 border-none outline-none resize-none min-h-[60px] bg-transparent"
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
                <button onClick={() => setImages([])} className="text-red-400 hover:text-red-600 text-sm">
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
                <HiOutlinePhotograph className="w-6 h-6 text-gray-400" />
                <input type="file" accept="image/*" multiple onChange={handleMultipleFileChange} className="hidden" />
              </label>
              <button
                onClick={() => setShowCamera(true)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <HiOutlineVideoCamera className="w-6 h-6 text-gray-400" />
              </button>
              <button
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                onClick={() => {
                  const newLocation = prompt("Add location:")
                  if (newLocation) setLocation(newLocation)
                }}
              >
                <HiOutlineLocationMarker className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <button
              onClick={handlePost}
              disabled={!caption.trim() && images.length === 0}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                caption.trim() || images.length > 0
                  ? "bg-secondary  text-white"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Post
            </button>
          </div>
        </div>

        <div>
          {posts
            .filter(
              (post) =>
                post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (post.location && post.location.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (post.tags && post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))),
            )
            .map((post) => (
              <PostCard key={post.id} post={post} onLike={handleLike} onComment={handleComment} onShare={handleShare} />
            ))}
        </div>

        {showCamera && <CameraCapture onCapture={handleCameraCapture} onClose={() => setShowCamera(false)} />}
      </div>
    </div>
  )
}

function CommunitySection() {
  const [activeTab, setActiveTab] = useState("nearby")
  const [searchQuery, setSearchQuery] = useState("")

  const tabs = [
    { id: "nearby", label: "Nearby" },
    { id: "follower", label: "Follower" },
    { id: "following", label: "Following" },
  ]

  const communityUsers = [
    {
      id: 1,
      name: "Jefferey Williams",
      subtitle: "Love my pet max",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
      isFollowing: false,
    },
    {
      id: 2,
      name: "Jefferey Williams",
      subtitle: "Love my pet max",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
      isFollowing: false,
    },
    {
      id: 3,
      name: "Jefferey Williams",
      subtitle: "Love my pet max",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
      isFollowing: false,
    },
    {
      id: 4,
      name: "Jefferey Williams",
      subtitle: "Love my pet max",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
      isFollowing: false,
    },
    {
      id: 5,
      name: "Jefferey Williams",
      subtitle: "Love my pet max",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
      isFollowing: false,
    },
  ]

  const [users, setUsers] = useState(communityUsers)

  const handleFollow = (userId) => {
    setUsers(users.map((user) => (user.id === userId ? { ...user, isFollowing: !user.isFollowing } : user)))
  }

  return (
    <div className="max-w-[70vh] mx-auto bg-white min-h-screen mt-4">

      <div className="p-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search here"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-4 py-3 bg-gray-100 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-secondary transition-all"
          />
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className="flex justify-between">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                activeTab === tab.id ? "text-secondary" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary rounded-full"/>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4">
        <div className="space-y-4">
          {users
            .filter(
              (user) =>
                user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                user.subtitle.toLowerCase().includes(searchQuery.toLowerCase()),
            )
            .map((user) => (
              <div key={user.id} className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3">
                  <img
                    src={user.avatar || "/placeholder.svg"}
                    alt={user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-medium text-gray-900 text-sm">{user.name}</h3>
                    <p className="text-gray-500 text-xs">{user.subtitle}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleFollow(user.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    user.isFollowing
                      ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      : "bg-secondary text-white"
                  }`}
                >
                  {user.isFollowing ? "Following" : "Follow"}
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

function PostAdmin() {
  const [activeSection, setActiveSection] = useState("feed")

  const navigationItems = [
    { id: "feed", label: "Feed", icon: FiHome },
    // { id: "profile", label: "Profile", icon: FiUser },
    // { id: "community", label: "Community", icon: FiUsers },
  ]

  const renderActiveSection = () => {
    switch (activeSection) {
      case "profile":
        return <ProfileSection />
      case "feed":
        return <FeedSection />
      case "community":
        return <CommunitySection />
      default:
        return <FeedSection />
    }
  }

  const getSectionTitle = () => {
    switch (activeSection) {
      case "profile":
        return "Profile"
      case "feed":
        return "Feed"
      case "community":
        return "Community"
      default:
        return "Feed"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-300 group ${
                    activeSection === item.id
                      ? "bg-secondary2 text-white shadow-lg transform translate-x-1"
                      : "text-gray-600 hover:bg-white/80 hover:text-gray-800 hover:shadow-md"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 mr-3 transition-transform duration-300 ${
                      activeSection === item.id ? "scale-110" : "group-hover:scale-105"
                    }`}
                  />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </div>
        </nav>
      </div>

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-900">{getSectionTitle()}</h1>
          </div>
        </header>
        <main className="flex-1 overflow-auto">{renderActiveSection()}</main>
      </div>
    </div>
  )
}

export default PostAdmin
