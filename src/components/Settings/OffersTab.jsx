// /SettingPage/OffersTab.jsx
import React from 'react';
import { MdOutlineLocalOffer } from "react-icons/md";
import { FiEdit3, FiEye, FiEyeOff, FiPercent, FiPlus, FiTag, FiTrash2, FiTrendingUp, FiUsers, FiCalendar } from 'react-icons/fi';

const OffersTab = ({
    offers,
    setShowCreateModal,
    showCreateModal,
    newOffer,
    setNewOffer,
    handleCreateOffer,
    toggleOfferStatus,
    deleteOffer
}) => (
    <div className="max-w-6xl">
        <div className="mb-6 flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Special Offers & Promotions</h2>
                <p className="text-gray-600">Create and manage special offers for your clinic</p>
            </div>
            <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center px-6 py-3 bg-secondary2 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold"
            >
                <FiPlus className="w-4 h-4 mr-2" />
                Create New Offer
            </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold text-blue-500 mb-1">Active Offers</p>
                        <p className="text-2xl font-bold text-blue-700">{offers?.filter(o => o.isActive).length}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-400 rounded-xl flex items-center justify-center">
                        <MdOutlineLocalOffer className="w-6 h-6 text-white" />
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold text-green-500 mb-1">Total Redemptions</p>
                        <p className="text-2xl font-bold text-green-700">{offers.reduce((acc, offer) => acc + offer.usageCount, 0)}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-400 rounded-xl flex items-center justify-center">
                        <FiTrendingUp className="w-6 h-6 text-white" />
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold text-purple-500 mb-1">Avg. Discount</p>
                        <p className="text-2xl font-bold text-purple-700">
                            {Math.round(offers.reduce((acc, offer) => acc + offer.discount, 0) / offers.length)}%
                        </p>
                    </div>
                    <div className="w-12 h-12 bg-purple-400 rounded-xl flex items-center justify-center">
                        <FiPercent className="w-6 h-6 text-white" />
                    </div>
                </div>
            </div>
        </div>

        {/* Offers List */}
        <div className="space-y-4">
            {offers.map((offer) => (
                <div key={offer.id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300">
                    <div className="p-6">
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-3">
                                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${offer.isActive
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-gray-100 text-gray-600'
                                        }`}>
                                        {offer.isActive ? 'Active' : 'Inactive'}
                                    </div>
                                    <div className="flex items-center space-x-1 px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs">
                                        <FiTag className="w-3 h-3" />
                                        <span>{offer.category}</span>
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold text-gray-800 mb-2">{offer.title}</h3>
                                <p className="text-gray-600 mb-4">{offer.description}</p>

                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                                    <div className="flex items-center space-x-1">
                                        <FiCalendar className="w-4 h-4" />
                                        <span>{offer.startDate} to {offer.endDate}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <FiUsers className="w-4 h-4" />
                                        <span>{offer.usageCount}/{offer.maxUsage} used</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4">
                                <div className="text-right">
                                    <div className="text-2xl font-bold text-secondary2 mb-1">
                                        {offer.type === 'percentage' ? `${offer.discount}% OFF` :
                                            offer.type === 'fixed' ? `$${offer.discount} OFF` : 'PACKAGE DEAL'}
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-secondary2 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${(offer.usageCount / offer.maxUsage) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <div className="flex flex-col space-y-2">
                                    <button
                                        onClick={() => toggleOfferStatus(offer.id)}
                                        className={`p-2 rounded-lg transition-all duration-300 ${offer.isActive
                                            ? 'bg-green-100 text-green-600 hover:bg-green-200'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                            }`}
                                        title={offer.isActive ? 'Deactivate' : 'Activate'}
                                    >
                                        {offer.isActive ? <FiEye className="w-4 h-4" /> : <FiEyeOff className="w-4 h-4" />}
                                    </button>

                                    <button
                                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-all duration-300"
                                        title="Edit Offer"
                                    >
                                        <FiEdit3 className="w-4 h-4" />
                                    </button>

                                    <button
                                        onClick={() => deleteOffer(offer.id)}
                                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all duration-300"
                                        title="Delete Offer"
                                    >
                                        <FiTrash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default OffersTab;
