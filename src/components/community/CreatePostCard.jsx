import { useEffect, useRef, useState } from "react";
import {
    HiOutlinePhotograph,
    HiOutlineVideoCamera,
    HiOutlineLocationMarker,
    HiChevronDown
} from "react-icons/hi";
import { uploadAssetToAWSWeb } from "../../utils/uploadAssetToAWSWeb";
import { toast } from "react-toastify";
import { apiGET, apiPOST } from "../../utils/apiHelper";
import { useSelector } from "react-redux";

const statusOptions = ["Public", "Friends Only", "Private"];


function CreatePostCard({ onPost }) {
    const fileInputRef = useRef(null);
    const statusRef = useRef(null);
    const { user } = useSelector((state) => state.auth);
    const [text, setText] = useState("");
    const [location, setLocation] = useState("");
    const [mediaFiles, setMediaFiles] = useState([]); // raw files
    const [mediaPreviews, setMediaPreviews] = useState([]); // blob preview URLs
    const [uploading, setUploading] = useState(false);
    const [privacy, setPrivacy] = useState("public");
    const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
    const [adminProfile, setAdminProfile] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await apiGET(`/admin/profile/${user?._id}`);
                if (response?.status === 200 && response?.data?.data) {
                    setAdminProfile(response.data.data);
                } else {
                    setAdminProfile({});
                }
            } catch (error) {
                console.error('Error fetching admin profile:', error);
                setAdminProfile({});
            }
        };

        if (user?._id) fetchData();
    }, []);

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);

        const previews = files.map((file) => ({
            file,
            url: URL.createObjectURL(file),
            type: file.type.startsWith("video") ? "video" : "image",
        }));

        setMediaFiles(files);
        setMediaPreviews(previews);
    };

    const extractHashtags = (str) =>
        (str.match(/#\w+/g) || []).map((tag) => tag.slice(1));

    const handleUploadAndPost = async () => {
        if (uploading) return;
        setUploading(true);

        try {
            // 1. Upload media to AWS
            const uploadedUrls = await Promise.all(
                mediaFiles.map((file) => uploadAssetToAWSWeb(file))
            );

            // 2. Build images array (with content type)
            const images = uploadedUrls.map((url, idx) => {
                const file = mediaFiles[idx];
                const type = file.type.startsWith("video") ? "video" : "image";
                return {
                    url,
                    content: type,
                };
            });

            // 3. Determine postType
            let postType = "text";
            if (images.length > 0) {
                const hasVideo = images.some((img) => img.content === "video");
                postType = hasVideo ? "video" : "image";
            }

            // 4. Create payload
            const payload = {
                caption: text,
                images,
                postType,
                // location, // optional
                tags: extractHashtags(text),
                privacy
            };

            // 5. Send to backend
            const response = await apiPOST("/posts/create-post-admin", payload);

            if (response?.status === 201 || response?.success) {
                toast.success("Post created successfully");
                if (typeof onPost === "function") {
                    onPost(); // calls setFeed([]), setPage(1), getFeed(1), etc. from FeedSection
                }
            } else {
                toast.error(response?.message || "Failed to create post");
            }
        } catch (err) {
            console.error("Error posting:", err);
            toast.error("An error occurred. Try again.");
        } finally {
            setUploading(false);
            setText("");
            setLocation("");
            setMediaFiles([]);
            setMediaPreviews([]);
            setStatusDropdownOpen(false);
            setPrivacy("public");
        }
    };



    useEffect(() => {
        const handleClickOutside = (event) => {
            if (statusRef.current && !statusRef.current.contains(event.target)) {
                setStatusDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="bg-white border rounded-lg p-4 shadow-sm">
            <div className="flex items-center space-x-3 mb-3">
                <img
                    src={adminProfile?.profileUrl}
                    alt="User"
                    className="w-10 h-10 rounded-full"
                />
                <div>
                    <h3 className="font-semibold text-gray-900">{adminProfile?.surName} {adminProfile?.firstName}</h3>
                    <div className="mt-2">
                        <div className="relative" ref={statusRef}>
                            <button
                                onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                                className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-800"
                            >
                                <span className="capitalize">{privacy.replace("-", " ")}</span>
                                <HiChevronDown className="w-4 h-4" />
                            </button>

                            {statusDropdownOpen && (
                                <div className="absolute z-30 left-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg min-w-[140px]">
                                    {statusOptions.map((status) => (
                                        <button
                                            key={status}
                                            className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg"
                                            onClick={() => {
                                                setPrivacy(status.toLowerCase().replace(" ", "-"));
                                                setStatusDropdownOpen(false);
                                            }}
                                        >
                                            {status}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>

            <textarea
                rows="3"
                className="w-full text-sm border-2 rounded-xl p-2 outline-none  hover:border-secondary2"
                placeholder="What do you want to talk about?"
                value={text}
                onChange={(e) => setText(e.target.value)}
            ></textarea>

            {mediaPreviews.length > 0 && (
                <div className="grid grid-cols-3 gap-2 my-3">
                    {mediaPreviews.map((media, idx) => (
                        <div key={idx} className="relative rounded overflow-hidden">
                            {media.type === "video" ? (
                                <video
                                    src={media.url}
                                    controls
                                    className="w-full rounded-md max-h-40 object-contain"
                                />
                            ) : (
                                <img
                                    src={media.url}
                                    alt="preview"
                                    className="w-full rounded-md max-h-40 object-contain"
                                />
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* <div className="flex items-center space-x-3 mb-3">

        <input
          type="text"
          placeholder="Add location"
          className="flex-1 text-sm border-b border-gray-300 py-1 outline-none"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div> */}

            <div className="flex items-center justify-between mt-3">
                <div className="flex space-x-4">
                    <button
                        onClick={() => fileInputRef.current.click()}
                        className="text-gray-500 hover:text-secondary2"
                        title="Add Photo"
                    >
                        <HiOutlinePhotograph className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => fileInputRef.current.click()}
                        className="text-gray-500 hover:text-secondary2"
                        title="Add Video"
                    >
                        <HiOutlineVideoCamera className="w-5 h-5" />
                    </button>
                    {/* <button
                        className="text-gray-500 hover:text-secondary2"
                        title=""
                    >
                        <HiOutlineLocationMarker className="w-5 h-5" />
                    </button> */}
                </div>

                <button
                    disabled={uploading || (!text && mediaFiles.length === 0)}
                    onClick={handleUploadAndPost}
                    className="bg-secondary2 text-white px-4 py-1.5 rounded-lg text-sm disabled:opacity-50"
                >
                    {uploading ? "Posting..." : "Post"}
                </button>
            </div>

            <input
                type="file"
                accept="image/*,video/*"
                multiple
                hidden
                ref={fileInputRef}
                onChange={handleFileChange}
            />
        </div>
    );
}

export default CreatePostCard;