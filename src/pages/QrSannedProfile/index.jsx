import React from 'react';
import logo from '../../images/icon/petvet_logo.png';
import profile from '../../images/vets/robert.svg';
import dog from '../../images/dog.jpg';

const QrScannedProfile = () => {
  const posts = [
    { id: 1, image: dog, likes: 124, comments: 23 },
    { id: 2, image: dog, likes: 89, comments: 12 },
    { id: 3, image: dog, likes: 156, comments: 34 },
    { id: 4, image: dog, likes: 72, comments: 8 },
    { id: 5, image: dog, likes: 201, comments: 45 },
    { id: 6, image: dog, likes: 63, comments: 7 },
  ];

  return (
    <div className="font-sans bg-white  mx-auto">
      <div className="p-3 border-b border-gray-300 sticky top-0 bg-white z-10">
        <img src={logo} alt="logo" className="h-8" />
      </div>

      <div className="px-20 sm:px-20">
        <div className="flex p-4 gap-4 sm:gap-6 items-start">
          <div className="flex-shrink-0">
            <img
              src={profile}
              alt="user profile"
              className="w-40 h-40 sm:w-20 sm:h-20 md:w-50 md:h-50 rounded-full object-cover border border-gray-200"
            />
          </div>

          <div className="flex-grow mt-0 sm:mt-2">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg sm:text-xl font-semibold">viral.kohli</h2>
            </div>

            <div className="flex space-x-4 sm:space-x-5 mb-3 text-sm sm:text-base">
              <div>
                <span className="font-semibold">1,026</span> posts
              </div>
              <div>
                <span className="font-semibold">27M</span> followers
              </div>
              <div>
                <span className="font-semibold">280</span> following
              </div>
            </div>

            <div className="text-sm sm:text-base">
              <p className="font-semibold">Viral Kohli</p>
              <p>ee sala cup namde!</p>
            </div>
          </div>
        </div>

        <div className="flex justify-around border-t border-gray-300 pt-3 mb-4">
          <button className="font-semibold text-xs sm:text-sm uppercase tracking-wider text-blue-500 border-t-2 border-blue-500 pt-3 -mt-3">
            All
          </button>
          <button className="font-semibold text-xs sm:text-sm uppercase tracking-wider text-gray-500">
            Photo
          </button>
          <button className="font-semibold text-xs sm:text-sm uppercase tracking-wider text-gray-500">
            Video
          </button>
          <button className="font-semibold text-xs sm:text-sm uppercase tracking-wider text-gray-500">
            Location
          </button>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-3 gap-1 sm:gap-2 mb-4">
          {posts.map((post) => (
            <div key={post.id} className="relative aspect-square group">
              <img
                src={post.image}
                alt={`Post ${post.id}`}
                className="w-full h-full object-cover"
              />
              {/* Hover overlay with stats - shown on non-touch devices */}
              <div className="hidden sm:absolute sm:inset-0 sm:bg-black sm:bg-opacity-0 group-hover:bg-opacity-50 sm:flex sm:items-center sm:justify-center sm:opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="flex text-white space-x-4">
                  <span className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                    {post.likes}
                  </span>
                  <span className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                    {post.comments}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QrScannedProfile;
