
import { useState } from "react"

import { FiUser, FiHome, FiUsers  } from "react-icons/fi"

import ProfileSection from "../components/community/ProfileSection"
import FeedSection from "../components/community/FeedSection"
import CommunitySection from "../components/community/CommunitySection"

function Post() {
  const [activeSection, setActiveSection] = useState("feed")

  const navigationItems = [
    { id: "feed", label: "Feed", icon: FiHome },
    { id: "profile", label: "Profile", icon: FiUser },
    { id: "community", label: "Community", icon: FiUsers  },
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
      default:
        return "Feed"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex border-t">
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-300 group ${activeSection === item.id
                    ? "bg-secondary2 text-white shadow-lg transform translate-x-1"
                    : "text-gray-600 hover:bg-white/80 hover:text-gray-800 hover:shadow-md"
                    }`}
                >
                  <Icon
                    className={`w-5 h-5 mr-3 transition-transform duration-300 ${activeSection === item.id ? "scale-110" : "group-hover:scale-105"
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
        {/* <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-900">{getSectionTitle()}</h1>
          </div>
        </header> */}
        <main className="flex-1 overflow-auto">{renderActiveSection()}</main>
      </div>
    </div>
  )
}

export default Post
