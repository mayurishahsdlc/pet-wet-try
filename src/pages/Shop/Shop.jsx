import React, { useState } from "react";
import { uploadAssetToAWSWeb } from "../../utils/uploadAssetToAWSWeb"
import { toast } from 'react-toastify';
import { apiPOST } from "../../utils/apiHelper";
import * as XLSX from 'xlsx';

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
    const [excelData, setExcelData] = useState([]);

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

    // const handleExcelUpload = (e) => {
    //     const file = e.target.files[0];
    //     if (!file) return;

    //     const reader = new FileReader();
    //     reader.onload = (evt) => {
    //         const bstr = evt.target.result;
    //         const wb = XLSX.read(bstr, { type: "binary" });
    //         const wsname = wb.SheetNames[0];
    //         const ws = wb.Sheets[wsname];
    //         const data = XLSX.utils.sheet_to_json(ws, { defval: "" }); // defval prevents undefined
    //         setExcelData(data);
    //         toast.success("Excel data loaded!");
    //     };
    //     reader.readAsBinaryString(file);
    // };


    const handleExcelUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (evt) => {
            try {
                const bstr = evt.target.result;
                const wb = XLSX.read(bstr, { type: "binary" });
                const wsname = wb.SheetNames[0];
                const ws = wb.Sheets[wsname];
                const data = XLSX.utils.sheet_to_json(ws, { defval: "" });

                setExcelData(data);
                toast.success("Excel data loaded!");

                // Chunk the data into batches of 2000 records
                const chunkSize = 2000;
                const totalChunks = Math.ceil(data.length / chunkSize);
                let successfulUploads = 0;
                let failedUploads = 0;

                // Process chunks sequentially
                for (let i = 0; i < totalChunks; i++) {
                    const start = i * chunkSize;
                    const end = start + chunkSize;
                    const chunk = data.slice(start, end);

                    try {
                        const response = await apiPOST("/shop/add-product", chunk);
                        if (response.status === 201) {
                            successfulUploads += chunk.length;
                            toast.success(`Uploaded ${successfulUploads}/${data.length} records...`);
                        } else {
                            failedUploads += chunk.length;
                            console.error(`Failed to upload chunk ${i + 1}/${totalChunks}`);
                        }
                    } catch (err) {
                        failedUploads += chunk.length;
                        console.error(`API Error for chunk ${i + 1}/${totalChunks}:`, err.message);
                    }

                    // Small delay between chunks to avoid overwhelming the server
                    await new Promise(resolve => setTimeout(resolve, 500));
                }

                // Final status message
                if (failedUploads === 0) {
                    toast.success(`All ${data.length} records uploaded successfully!`);
                } else {
                    toast.warning(
                        `Upload completed with ${successfulUploads} successes and ${failedUploads} failures.`
                    );
                }

            } catch (error) {
                console.error("Excel parsing failed", error);
                toast.error("Failed to parse Excel file");
            }
        };
        reader.readAsBinaryString(file);
    };
    console.log("Excel Data:", excelData); // Debug
    console.log("Excel Data length:", excelData?.length); // Debug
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
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Add Shop / Offer</h2>
                <div className="mt-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-700">Bulk Upload from Excel</h3>
                    <div className="flex items-center gap-4">
                        <input
                            type="file"
                            accept=".xlsx, .xls, .csv"
                            onChange={handleExcelUpload}
                            className="file:border file:border-gray-300 file:rounded file:px-3 file:py-1"
                        />
                        <span className="text-sm text-gray-500">Upload .xlsx file with proper column headers</span>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Shop;