// AuthLayout.js
import React from 'react';
// import hocCoverCity from '../images/cover/hoc-cover-city.png';

const AuthBaseLayout = ({ children }) => {
    return (
        <div className="flex min-h-screen bg-gray-900 overflow-hidden">
            <div
                className="hidden md:block md:w-1/2 bg-cover"
                // style={{ backgroundImage: `url(${hocCoverCity})` }}
            ></div>

            <div className="flex w-full md:w-1/2 bg-white">
                <div className="w-full max-w-full max-h-screen overflow-auto">
                    <div className="mx-4 my-20 md:my-16 md:mx-10 lg:my-28 lg:mx-28">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthBaseLayout;
