import React, { useState } from "react";
import { uploadAssetToAWSWeb } from "../../utils/uploadAssetToAWSWeb";
import { toast } from "react-toastify";
import { apiPOST } from "../../utils/apiHelper";
import * as XLSX from "xlsx";

const AddHoliday = () => {
    const [uploadProgress, setUploadProgress] = useState(0);
    const [status, setStatus] = useState("idle"); // idle | extracting | uploading | completed | failed
    const [extracting, setExtracting] = useState(false);

 const handleExcelUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
        try {
            setStatus("extracting");
            setExtracting(true);

            const bstr = evt.target.result;
            const wb = XLSX.read(bstr, { type: "binary" });
            const wsname = wb.SheetNames[0];
            const ws = wb.Sheets[wsname];

            const rawData = XLSX.utils.sheet_to_json(ws, { defval: "" });

            // Helper to convert Excel serial dates to YYYY-MM-DD
            const excelDateToISO = (value) => {
                if (typeof value === "number") {
                    const utc_days = value - 25569;
                    const utc_date = new Date(utc_days * 86400 * 1000);
                    return utc_date.toISOString().split("T")[0];
                }
                if (typeof value === "string") {
                    const date = new Date(value);
                    return !isNaN(date) ? date.toISOString().split("T")[0] : "";
                }
                return "";
            };

            // Transform the raw data
            const data = rawData.map((row) => ({
                state: row["Bundesland"] || "",
                date: excelDateToISO(row["Datum"]),
                occasion: row["Feiertag"] || ""
            })).filter(item => item.state && item.date && item.occasion);

            setExtracting(false);
            toast.success("Excel data extracted successfully!");
            console.log("Extracted data:", data);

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
                    const response = await apiPOST("/holiday/add-holidays", chunk);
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
        <div className="p-8 bg-white rounded-2xl shadow-xl w-full max-w-4xl mx-auto mt-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">📦 Add Holidays</h2>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6">
                <h3 className="text-xl font-semibold text-gray-700 mb-3">📁 Bulk Upload from Excel</h3>

                <div className="flex flex-col gap-3">
                    <input
                        type="file"
                        accept=".xlsx, .xls, .csv"
                        onChange={handleExcelUpload}
                        className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 cursor-pointer"
                    />
                    <span className="text-sm text-gray-500">
                        Upload an Excel file with proper column headers.
                    </span>
                </div>
            </div>

            {/* Extracting loader */}
            {extracting && (
                <div className="p-4 bg-white border border-yellow-100 rounded-xl shadow-sm flex items-center space-x-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-yellow-500"></div>
                    <span className="text-yellow-700 font-medium text-base">
                        Extracting data from Excel file...
                    </span>
                </div>
            )}

            {/* Uploading Progress UI */}
            {status === "uploading" || status === "completed" || status === "failed" ? (
                <div className="p-6 mt-4 bg-white border border-teal-100 rounded-xl shadow-sm">
                    <div className="flex items-center justify-between mb-2">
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

export default AddHoliday;
