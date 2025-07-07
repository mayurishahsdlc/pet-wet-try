import { useState } from "react"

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

export default CommunitySection