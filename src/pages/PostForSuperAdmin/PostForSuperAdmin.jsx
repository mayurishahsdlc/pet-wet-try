import React, { useState } from 'react';
import MapPost from '../MapPost';
import PostAdmin from '../PostAdmin';

const PostForSuperAdmin = () => {
    const [activeTab, setActiveTab] = useState(2);

    return (

        <div>
            <div className="w-full flex  mt-6">
                <div className="flex items-start mb-2 ml-5">
                    <h1 className="text-2xl font-bold text-gray-800">Hazard Post</h1>
                    {/*      */}
                    {/* <button
                        onClick={() => setActiveTab(2)}
                        className={`px-6 py-2 w-40 rounded-full transition-all duration-300 font-medium
                        ${activeTab === 2
                                ? 'bg-teal-500 text-white shadow'
                                : 'text-gray-600 hover:bg-gray-200'}`}
                    >
                        Hazard Post
                    </button> */}
                </div>

            </div>
            {activeTab === 1 && <PostAdmin />}
            {activeTab === 2 && <MapPost />}

        </div>
    );
};

export default PostForSuperAdmin;
