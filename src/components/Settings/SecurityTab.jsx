// /SettingPage/SecurityTab.jsx
import React from 'react';
import { FiLock } from 'react-icons/fi';

const SecurityTab = ({ handleChangePassword }) => (
    <div className="max-w-2xl">
        <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Security & Privacy</h2>
            <p className="text-gray-600">Keep your account safe and secure</p>
        </div>

        <div className="space-y-4">
            {[
                {
                    title: 'Change Password',
                    description: 'Update your account password regularly',
                    icon: FiLock,
                    action: 'Change',
                    onClick: handleChangePassword
                },
            ].map((item, index) => {
                const Icon = item.icon;
                return (
                    <div key={index}  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 group">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-red-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <Icon className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                                    <p className="text-sm text-gray-500">{item.description}</p>
                                    <p className="text-xs text-gray-400 mt-1">{item.status}</p>
                                </div>
                            </div>
                            <button onClick={item.onClick} className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 rounded-xl transition-all duration-300 font-medium">
                                {item.action}
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
);

export default SecurityTab;
