import React, { useState } from "react";
import { toast } from "react-toastify";
import * as XLSX from "xlsx";
import { apiPOST } from "../utils/apiHelper";

const ImportAllPois = () => {
    const [uploadProgress, setUploadProgress] = useState(0);
    const [status, setStatus] = useState("idle");
    const [extracting, setExtracting] = useState(false);
    const [selectedType, setSelectedType] = useState("");

    const handleExcelUpload = async (e) => {
        const file = e.target.files[0];
        if (!file || !selectedType) {
            toast.error("Please select a POI type before uploading.");
            return;
        }

        const reader = new FileReader();
        reader.onload = async (evt) => {
            try {
                setStatus("extracting");
                setExtracting(true);

                const bstr = evt.target.result;
                const wb = XLSX.read(bstr, { type: "binary" });
                const wsname = wb.SheetNames[0];
                const ws = wb.Sheets[wsname];
                const data = XLSX.utils.sheet_to_json(ws, { defval: "" });

                setExtracting(false);
                toast.success("Excel data extracted successfully!");

                const chunkSize = 2000;
                const totalChunks = Math.ceil(data.length / chunkSize);
                let successfulUploads = 0;
                let failedUploads = 0;

                setStatus("uploading");

                for (let i = 0; i < totalChunks; i++) {
                    const start = i * chunkSize;
                    const end = start + chunkSize;
                    const chunk = data.slice(start, end);

                    try {
                        const response = await apiPOST(`/import-pois/${selectedType}`, chunk);
                        if (response.status === 201) {
                            successfulUploads += chunk.length;
                        } else {
                            failedUploads += chunk.length;
                        }
                    } catch (err) {
                        failedUploads += chunk.length;
                        console.error(`Chunk ${i + 1} Error:`, err.message);
                    }

                    setUploadProgress(Math.round(((i + 1) / totalChunks) * 100));
                    await new Promise((resolve) => setTimeout(resolve, 300));
                }

                setStatus("completed");

                if (failedUploads === 0) {
                    toast.success(`All ${data.length} records uploaded successfully!`);
                } else {
                    toast.warning(
                        `Completed with ${successfulUploads} successes and ${failedUploads} failures.`
                    );
                }
            } catch (error) {
                console.error("File parsing failed", error);
                setStatus("failed");
                setExtracting(false);
                toast.error("Failed to extract Excel file");
            }
        };

        reader.readAsBinaryString(file);
    };

    return (
        <div className="p-4 sm:p-8 bg-white rounded-2xl shadow-xl w-full max-w-4xl mx-auto mt-4 sm:mt-8">
            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200 mb-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-700">
                    📁 Bulk Upload from Excel
                </h3>
                <div className="flex flex-col sm:flex-row gap-3 mb-3">
                    <select
                        className="py-2 px-3 rounded-md border border-gray-300 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-auto"
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                    >
                        <option value="" disabled>Select POI Type</option>
                        <option value="map">Map POIs</option>
                        <option value="services">Services POIs</option>
                        <option value="pet-cafes">Pet Cafes POIs</option>
                        <option value="pet-shops">Pet Shops POIs</option>
                        <option value="vet-list">Vet List POIs</option>
                    </select>
                    <div className="flex flex-col gap-3 w-full sm:w-auto">
                        <input
                            type="file"
                            accept=".xlsx, .xls, .csv"
                            onChange={handleExcelUpload}
                            className="file:mr-2 sm:file:mr-4 file:py-2 file:px-3 sm:file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 cursor-pointer w-full"
                        />
                    </div>
                </div>
                <span className="text-sm text-gray-500 block">
                    Upload an Excel file with proper column headers.
                </span>
            </div>

            {extracting && (
                <div className="p-4 bg-white border border-yellow-100 rounded-xl shadow-sm flex items-center space-x-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-yellow-500 flex-shrink-0"></div>
                    <span className="text-yellow-700 font-medium text-base">
                        Extracting data from Excel file...
                    </span>
                </div>
            )}

            {status === "uploading" || status === "completed" || status === "failed" ? (
                <div className="p-4 sm:p-6 mt-4 bg-white border border-teal-100 rounded-xl shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                        <span className="font-medium text-gray-700">
                            {status === "uploading" && "🚀 Uploading records..."}
                            {status === "completed" && "✅ Upload Complete!"}
                            {status === "failed" && "❌ Failed to process file."}
                        </span>
                        <span className="text-sm text-teal-600 font-semibold">
                            {uploadProgress}%
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
                        <div
                            className={`h-full transition-all duration-300 ease-out ${status === "completed"
                                ? "bg-green-500"
                                : status === "failed"
                                    ? "bg-red-500"
                                    : "bg-gradient-to-r from-teal-400 to-teal-600"
                                }`}
                            style={{ width: `${uploadProgress}%` }}
                        />
                    </div>
                </div>
            ) : null}
        </div>
    );
};

export default ImportAllPois;