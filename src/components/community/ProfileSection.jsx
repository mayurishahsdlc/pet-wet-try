import { useState } from "react"
import { IoCameraReverseOutline } from "react-icons/io5"

function ProfileSection() {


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

        <h1 className="text-xl font-semibold text-gblack mb-1">Aryan Soni</h1>
        <p className="text-gray-500 text-sm mb-6">aryansoni@gmail.com</p>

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

export default ProfileSection