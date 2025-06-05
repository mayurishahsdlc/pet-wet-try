import React, { useState } from "react";
import { uploadAssetToAWSWeb } from "../../utils/uploadAssetToAWSWeb"
import { toast } from 'react-toastify';
import { apiPOST } from "../../utils/apiHelper";

// Moved these components outside to prevent recreation on each render
const Input = ({ label, ...props }) => (
    <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-600">{label}</label>
        <input
            {...props}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
    </div>
);

const Textarea = ({ label, ...props }) => (
    <div className="flex flex-col col-span-2">
        <label className="mb-1 font-medium text-gray-600">{label}</label>
        <textarea
            rows={3}
            {...props}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
    </div>
);

const FileInput = ({ label, name, onChange }) => (
    <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-600">{label}</label>
        <input
            type="file"
            name={name}
            accept="image/*"
            onChange={onChange}
            className="file:border file:border-gray-300 file:rounded file:px-3 file:py-1"
        />
    </div>
);

const Select = ({ label, name, value, onChange, options }) => (
    <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-600">{label}</label>
        <select
            name={name}
            value={value}
            onChange={onChange}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-teal-400"
        >
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
    </div>
);

const Shop = () => {
    const [formData, setFormData] = useState({
        fitpezOfferId: "",
        shopName: "",
        description: "",
        serviceLocation: "",
        shopLogo: null,
        brand: "",
        brandProductImage: null,
        brandProductName: "",
        brandProductPackaging: "",
        gtin: "",
        fitpezProductName: "",
        productType: "product",
        offerText: "",
        productLink: "",
        price: "",
        offerStartDate: "",
        offerEndDate: "",
        petType: [],
        isActive: true,
    });

    const petTypes = ["Dog", "Cat"];

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        if (type === "checkbox") {
            setFormData((prev) => ({
                ...prev,
                [name]: checked
                    ? [...prev[name], value]
                    : prev[name].filter((v) => v !== value),
            }));
        } else if (type === "file") {
            setFormData((prev) => ({
                ...prev,
                [name]: files[0],
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const handleSubmit = async () => {

        try {
            const response = await apiPOST('/shop/add-product', formData);
            if (response.status === 201) {
                toast.success('Product added successfully!');
                setFormData({
                    fitpezOfferId: "",
                    shopName: "",
                    description: "",
                    serviceLocation: "",
                    shopLogo: null,
                    brand: "",
                    brandProductImage: null,
                    brandProductName: "",
                    brandProductPackaging: "",
                    gtin: "",
                    fitpezProductName: "",
                    productType: "product",
                    offerText: "",
                    productLink: "",
                    price: "",
                    offerStartDate: "",
                    offerEndDate: "",
                    petType: [],
                    isActive: true,
                });

            } else {
                toast.error('Failed to post.');
            }
        } catch (error) {
            toast.error('An error occurred while posting the product.');
            console.log(error);
        }
    };

    const UploadImage = async (file) => {
        const awsUrl = await uploadAssetToAWSWeb(file);
        return awsUrl;
    };

    return (
        <div className="p-8 bg-white shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Add Shop / Offer</h2>

            <div className="space-y-6">
                {/* Basic Info */}
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-700">Basic Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Fitpez Offer ID"
                            name="fitpezOfferId"
                            value={formData.fitpezOfferId}
                            onChange={handleChange}
                        />
                        <Input
                            label="Shop Name"
                            name="shopName"
                            value={formData.shopName}
                            onChange={handleChange}
                        />
                        <Input
                            label="Service Location (City, Zip)"
                            name="serviceLocation"
                            value={formData.serviceLocation}
                            onChange={handleChange}
                        />
                        <FileInput
                            label="Shop Logo"
                            name="shopLogo"
                            onChange={async (e) => {
                                const file = e.target.files[0];
                                if (!file) return;
                                const awsUrl = await UploadImage(file);
                                setFormData((prev) => ({
                                    ...prev,
                                    shopLogo: awsUrl,
                                }));
                            }}
                        />
                        <Textarea
                            label="Description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Brand & Product */}
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-700">Product & Brand Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Brand Name"
                            name="brand"
                            value={formData.brand}
                            onChange={handleChange}
                        />
                        <Input
                            label="Brand Product Name"
                            name="brandProductName"
                            value={formData.brandProductName}
                            onChange={handleChange}
                        />
                        <FileInput
                            label="Brand Product Image"
                            name="brandProductImage"
                            onChange={async (e) => {
                                const file = e.target.files[0];
                                if (!file) return;
                                const awsUrl = await UploadImage(file);
                                setFormData((prev) => ({
                                    ...prev,
                                    brandProductImage: awsUrl,
                                }));
                            }}
                        />
                        <Input
                            label="Product Packaging (e.g., 400g, 1L)"
                            name="brandProductPackaging"
                            value={formData.brandProductPackaging}
                            onChange={handleChange}
                        />
                        <Input
                            label="GTIN (Barcode ID)"
                            name="gtin"
                            value={formData.gtin}
                            onChange={handleChange}
                        />
                        <Input
                            label="Fitpez Product Name"
                            name="fitpezProductName"
                            value={formData.fitpezProductName}
                            onChange={handleChange}
                        />
                        <Input
                            label="Affiliate/Product Link"
                            name="productLink"
                            value={formData.productLink}
                            onChange={handleChange}
                            type="url"
                        />
                    </div>
                </div>

                {/* Offer/Service */}
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-700">Offer / Service</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <Select
                            label="Product Type"
                            name="productType"
                            value={formData.productType}
                            onChange={handleChange}
                            options={[
                                { label: "Product", value: "product" },
                                { label: "Offer", value: "offer" },
                                { label: "Service", value: "service" },
                            ]}
                        />
                        {formData.productType === "product" && (
                            <Input
                                label="Price (e.g., 24.99€)"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                type="number"
                                step="0.01"
                            />
                        )}
                        {formData.productType === "offer" && (
                            <Input
                                label="Offer Text (e.g., 20% OFF)"
                                name="offerText"
                                value={formData.offerText}
                                onChange={handleChange}
                            />
                        )}
                        <Input
                            label="Offer Start Date"
                            name="offerStartDate"
                            type="date"
                            value={formData.offerStartDate}
                            onChange={handleChange}
                        />
                        <Input
                            label="Offer End Date"
                            name="offerEndDate"
                            type="date"
                            value={formData.offerEndDate}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Pet Type */}
                <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-700">Applicable For</h3>
                    <div className="flex gap-6">
                        {petTypes.map((type) => (
                            <label key={type} className="flex items-center gap-2 text-gray-700">
                                <input
                                    type="checkbox"
                                    name="petType"
                                    value={type}
                                    checked={formData.petType.includes(type)}
                                    onChange={handleChange}
                                />
                                {type}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Submit */}
                <div className="text-center">
                    <button
                        onClick={handleSubmit}
                        className="mt-6 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-6 rounded-lg shadow"
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Shop;