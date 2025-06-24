import React, { useState } from 'react';
import MapPost from '../MapPost';
import PostAdmin from '../PostAdmin';

const PostForSuperAdmin = () => {
    const [activeTab, setActiveTab] = useState(1);

    return (

        <div>
            <div className="w-full flex justify-center mt-6">
                <div className="flex bg-gray-100 rounded-full shadow-inner p-1">
                    <button
                        onClick={() => setActiveTab(1)}
                        className={`px-6 py-2 w-40 rounded-full transition-all duration-300 font-medium
                        ${activeTab === 1
                                ? 'bg-teal-500 text-white shadow'
                                : 'text-gray-600 hover:bg-gray-200'}`}
                    >
                        Post
                    </button>
                    <button
                        onClick={() => setActiveTab(2)}
                        className={`px-6 py-2 w-40 rounded-full transition-all duration-300 font-medium
                        ${activeTab === 2
                                ? 'bg-teal-500 text-white shadow'
                                : 'text-gray-600 hover:bg-gray-200'}`}
                    >
                        Hazard Post
                    </button>
                </div>

            </div>
            {activeTab === 1 && <PostAdmin />}
            {activeTab === 2 && <MapPost />}

        </div>
    );
};

export default PostForSuperAdmin;
