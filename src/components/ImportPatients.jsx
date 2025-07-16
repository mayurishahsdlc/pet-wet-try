import React, { useState } from "react";
import { toast } from "react-toastify";
import * as XLSX from "xlsx";
import { apiPOST } from "../utils/apiHelper";

const ImportPatients = () => {
    const [uploadProgress, setUploadProgress] = useState(0);
    const [status, setStatus] = useState("idle");
    const [extracting, setExtracting] = useState(false);

    const handleExcelUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) {
            toast.error("Please select a valid Excel file.");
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
                toast.success("Patient data extracted successfully!");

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
                        const response = await apiPOST("/import-patients/bulk-import", chunk);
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
                    toast.success(`All ${data.length} patient records uploaded successfully!`);
                } else {
                    toast.warning(
                        `Upload finished with ${successfulUploads} successes and ${failedUploads} failures.`
                    );
                }
            } catch (error) {
                console.error("Failed to extract patient data", error);
                setStatus("failed");
                setExtracting(false);
                toast.error("Failed to process Excel file.");
            }
        };

        reader.readAsBinaryString(file);
    };

    return (
        <div className="p-4 sm:p-8 bg-white rounded-2xl border w-full max-w-4xl mx-auto">
            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200 mb-6">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 text-gray-700">
                    📁 Import Patients from Excel
                </h3>
                <input
                    type="file"
                    accept=".xlsx, .xls, .csv"
                    onChange={handleExcelUpload}
                    className="file:mr-2 sm:file:mr-4 file:py-2 file:px-3 sm:file:px-4 file:rounded-full file:border-0 file:text-xs sm:file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 cursor-pointer w-full"
                />
                <p className="text-xs sm:text-sm text-gray-500 mt-2">
                    Upload an Excel file containing patient details with proper column headers.
                </p>
            </div>

            {extracting && (
                <div className="p-3 sm:p-4 bg-white border border-yellow-100 rounded-xl shadow-sm flex items-center space-x-2 sm:space-x-3">
                    <div className="animate-spin rounded-full h-5 w-5 sm:h-6 sm:w-6 border-b-2 border-yellow-500"></div>
                    <span className="text-yellow-700 font-medium text-sm sm:text-base">
                        Extracting patient data...
                    </span>
                </div>
            )}

            {status !== "idle" && (
                <div className="p-4 sm:p-6 mt-4 bg-white border border-blue-100 rounded-xl shadow-sm">
                    <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <span className="font-medium text-gray-700 text-sm sm:text-base">
                            {status === "uploading" && "🚀 Uploading patients..."}
                            {status === "completed" && "✅ Upload Complete!"}
                            {status === "failed" && "❌ Upload Failed!"}
                        </span>
                        <span className="text-xs sm:text-sm text-blue-600 font-semibold">{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 h-3 sm:h-4 rounded-full overflow-hidden">
                        <div
                            className={`h-full transition-all duration-300 ease-out ${status === "completed"
                                ? "bg-green-500"
                                : status === "failed"
                                    ? "bg-red-500"
                                    : "bg-blue-500"
                                }`}
                            style={{ width: `${uploadProgress}%` }}
                        ></div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImportPatients;
