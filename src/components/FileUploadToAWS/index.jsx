import { useRef, useState, useEffect } from "react";
import { uploadAssetToAWSWeb } from "../../utils/uploadAssetToAWSWeb";
import uploadIcon from "../../images/icon/upload.svg";
import CloseIcon from "@mui/icons-material/Close";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    Grid,
    Typography,
} from "@mui/material";

const mimeTypesMap = {
    image: ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "image/jpg", "image/bmp", "image/heic"],
    document: [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ],
};

const getAcceptString = (types = []) => {
    return types.flatMap((type) => mimeTypesMap[type] || []).join(",");
};

const isImage = (url) => /\.(jpg|jpeg|png|webp|svg|bmp|heic)$/i.test(url);

const FileUploadToAWS = ({
    title,
    onFileSelect,
    error,
    type = ["image"],
    multiple = false,
    initialUrl = null,
    isProfilePic = false
}) => {
    const inputRef = useRef(null);
    const [previewFiles, setPreviewFiles] = useState([]);
    const [showPreviewModal, setShowPreviewModal] = useState(false);
    const [showProfilePicModal, setShowProfilePicModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleUpload = () => {
        if (inputRef.current) {
            inputRef.current.click();
        }
        setShowProfilePicModal(false);
    };

    const handleRemove = () => {
        setPreviewFiles([]);
        onFileSelect(multiple ? [] : null);
        setShowProfilePicModal(false);
    };

    const handleRemoveFile = (urlToRemove) => {
        const updatedFiles = previewFiles.filter(url => url !== urlToRemove);
        setPreviewFiles(updatedFiles);
        onFileSelect(multiple ? updatedFiles : updatedFiles[0] || null);
    };

    useEffect(() => {
        if (initialUrl) {
            const list = Array.isArray(initialUrl) ? initialUrl : [initialUrl];
            setPreviewFiles(list);
        }
    }, [initialUrl]);

    const handleFileChange = async (e) => {
        const files = Array.from(e.target.files);
        if (!files.length) return;

        setLoading(true);
        try {
            const uploadedUrls = [];

            for (const file of files) {
                const allowedTypes = type.flatMap((t) => mimeTypesMap[t] || []);
                if (!allowedTypes.includes(file.type)) {
                    alert(`File type not allowed: ${file.name}`);
                    continue;
                }

                const uploadType = mimeTypesMap.image.includes(file.type)
                    ? "photo"
                    : "document";

                const url = await uploadAssetToAWSWeb(file, uploadType);
                uploadedUrls.push(url);
            }

            const updatedPreviews = multiple
                ? [...previewFiles, ...uploadedUrls]
                : uploadedUrls;

            setPreviewFiles(updatedPreviews);
            onFileSelect(multiple ? updatedPreviews : updatedPreviews[0]);
        } catch (err) {
            console.error("Upload error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handlePreviewClick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (isProfilePic) {
            setShowProfilePicModal(true)
            return
        }
        setShowPreviewModal(true);
    };

    return (
        <div>
            <h2 className="text-sm text-black font-medium mb-1">{title}</h2>
            <label
                className="p-[12px] h-56 relative flex flex-col items-center justify-center w-full border-2 border-gray-200 border-dashed rounded-xl bg-white cursor-pointer hover:border-gray-400 transition"
            >
                <input
                    type="file"
                    accept={getAcceptString(type)}
                    ref={inputRef}
                    onChange={handleFileChange}
                    multiple={multiple}
                    className="hidden"
                />
                {loading ? (
                    <p className="text-gray-400">Uploading...</p>
                ) : previewFiles.length > 0 ? (
                    <div className="text-center" onClick={handlePreviewClick}>
                        {multiple ? (
                            <div className="text-sm text-gray-600 underline cursor-pointer">
                                {previewFiles.length} file(s) uploaded — Click to preview
                            </div>
                        )
                            :
                            isImage(previewFiles[0]) ? (
                                <img
                                    src={previewFiles[0]}
                                    alt="Uploaded"
                                    className="min-w-65 lg:min-w-75 h-56 object-cover rounded-xl shadow"
                                />
                            )
                                : (
                                    <p className="text-sm text-blue-500 underline cursor-pointer">
                                        {previewFiles[0].split("/").pop()}
                                    </p>
                                )}
                    </div>
                ) : (
                    <>
                        <img src={uploadIcon} alt="Upload Icon" className="mb-2" />
                        <p className="text-gray-300 text-center">
                            Click to upload {multiple ? "files" : "file"}
                            <br />
                            {type.includes("image") && type.includes("document")
                                ? "Images, PDFs, Word, etc."
                                : type.includes("image")
                                    ? "JPG, PNG, SVG, etc."
                                    : "PDF, Word, Excel, etc."}
                        </p>
                    </>
                )}
                {error && <p className="text-red-500 absolute top-1 left-2">{error}</p>}
            </label>

            {/* Preview Modal */}
            <Dialog
                open={showPreviewModal}
                onClose={() => setShowPreviewModal(false)}
                fullWidth
                maxWidth="md"
            >
                <DialogTitle>
                    File Previews
                    <IconButton
                        aria-label="close"
                        onClick={() => setShowPreviewModal(false)}
                        sx={{ position: "absolute", right: 8, top: 8 }}
                    >
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                    <Grid container spacing={2}>
                        {previewFiles.map((url, idx) => {
                            const fileName = url.split("/").pop();
                            const isImageFile = isImage(fileName);

                            return (
                                <Grid item xs={12} sm={6} key={idx} style={{ position: "relative" }}>
                                    {/* Remove Button */}
                                    <IconButton
                                        size="small"
                                        onClick={() => handleRemoveFile(url)}
                                        style={{
                                            position: "absolute",
                                            top: 24,
                                            right: 8,
                                            zIndex: 2,
                                            border: "1px solid #dadce0",
                                            background: "rgba(255,255,255,0.7)",
                                        }}
                                    >
                                        <CloseIcon fontSize="small" />
                                    </IconButton>

                                    {isImageFile ? (
                                        <img
                                            src={url}
                                            alt={`preview-${idx}`}
                                            style={{
                                                width: "100%",
                                                height: "200px",
                                                objectFit: "cover",
                                                borderRadius: 8,
                                                border: "1px solid #dadce0",
                                            }}
                                        />
                                    ) : (
                                        <div
                                            style={{
                                                border: "1px solid #ccc",
                                                borderRadius: 8,
                                                padding: 12,
                                                height: "200px",
                                                display: "flex",
                                                flexDirection: "column",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                textAlign: "center",
                                                position: "relative",
                                            }}
                                        >
                                            <Typography variant="subtitle2">{fileName}</Typography>
                                            <a
                                                href={url}
                                                download={fileName}
                                                className="text-blue-500 underline mt-2"
                                            >
                                                Download
                                            </a>
                                        </div>
                                    )}
                                </Grid>
                            );
                        })}
                    </Grid>
                </DialogContent>
            </Dialog>

            {showProfilePicModal && (
                <Dialog open={showProfilePicModal} onClose={() => setShowProfilePicModal(false)}>
                    <DialogContent className="p-0">
                        <div className="w-[350px] bg-white rounded-md overflow-hidden text-center">
                            <div className="py-4 border-b">
                                <h2 className="font-semibold text-black text-lg">Change Profile Photo</h2>
                            </div>
                            <button
                                onClick={handleUpload}
                                className="w-full py-3 text-sm font-semibold text-blue-500 hover:bg-gray-100 transition"
                            >
                                Upload Photo
                            </button>
                            <div className="border-t" />
                            <button
                                onClick={handleRemove}
                                className={`w-full py-3 text-sm font-semibold ${previewFiles.length ? 'text-red-500' : 'text-gray-400 cursor-not-allowed'} hover:bg-gray-100 transition`}
                                disabled={!previewFiles.length}
                            >
                                Remove Current Photo
                            </button>
                            <div className="border-t" />
                            <button
                                onClick={() => setShowProfilePicModal(false)}
                                className="w-full py-3 text-sm text-black hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>
                        </div>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    );
};

export default FileUploadToAWS;