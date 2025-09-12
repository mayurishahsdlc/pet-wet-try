import { useEffect, useRef, useState } from "react";
import {
    HiOutlinePhotograph,
    HiOutlineVideoCamera,
    HiOutlineLocationMarker,
    HiChevronDown,
    HiX,
    HiSearch
} from "react-icons/hi";
import { uploadAssetToAWSWeb } from "../../utils/uploadAssetToAWSWeb";
import { toast } from "react-toastify";
import { apiGET, apiPOST } from "../../utils/apiHelper";
import { useSelector } from "react-redux";

const statusOptions = ["Public", "Friends Only", "Private"];

function CreatePostCard({ onPost }) {
    const fileInputRef = useRef(null);
    const statusRef = useRef(null);
    const contactsRef = useRef(null);
    const { user } = useSelector((state) => state.auth);
    const [text, setText] = useState("");
    const [location, setLocation] = useState("");
    const [mediaFiles, setMediaFiles] = useState([]); // raw files
    const [mediaPreviews, setMediaPreviews] = useState([]); // blob preview URLs
    const [uploading, setUploading] = useState(false);
    const [privacy, setPrivacy] = useState("public");
    const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
    const [adminProfile, setAdminProfile] = useState(null);
    
    // New states for contact selection
    const [contacts, setContacts] = useState([]);
    const [selectedContacts, setSelectedContacts] = useState([]);
    const [contactsDropdownOpen, setContactsDropdownOpen] = useState(false);
    const [contactSearchTerm, setContactSearchTerm] = useState("");
    const [loadingContacts, setLoadingContacts] = useState(false);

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

    // Fetch contacts when privacy is set to private
    useEffect(() => {
        const fetchContacts = async () => {
            if (privacy === "private") {
                setLoadingContacts(true);
                try {
                    const response = await apiGET("/admin/contacts"); // Adjust endpoint as needed
                    if (response?.status === 200 && response?.data?.data) {
                        setContacts(response.data.data);
                    } else {
                        setContacts([]);
                    }
                } catch (error) {
                    console.error('Error fetching contacts:', error);
                    setContacts([]);
                } finally {
                    setLoadingContacts(false);
                }
            }
        };

        fetchContacts();
    }, [privacy]);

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

    const handleContactSelect = (contact) => {
        if (selectedContacts.find(c => c._id === contact._id)) {
            setSelectedContacts(selectedContacts.filter(c => c._id !== contact._id));
        } else {
            setSelectedContacts([...selectedContacts, contact]);
        }
    };

    const removeSelectedContact = (contactId) => {
        setSelectedContacts(selectedContacts.filter(c => c._id !== contactId));
    };

    const filteredContacts = contacts.filter(contact =>
        contact.name?.toLowerCase().includes(contactSearchTerm.toLowerCase()) ||
        contact.firstName?.toLowerCase().includes(contactSearchTerm.toLowerCase()) ||
        contact.lastName?.toLowerCase().includes(contactSearchTerm.toLowerCase())
    );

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
                tags: extractHashtags(text),
                privacy,
                // Add selected contacts for private posts
                ...(privacy === "private" && selectedContacts.length > 0 && {
                    selectedContacts: selectedContacts.map(c => c._id)
                })
            };

            // 5. Send to backend
            const response = await apiPOST("/posts/create-post-admin", payload);

            if (response?.status === 201 || response?.success) {
                toast.success("Post created successfully");
                if (typeof onPost === "function") {
                    onPost();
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
            setContactsDropdownOpen(false);
            setPrivacy("public");
            setSelectedContacts([]);
            setContactSearchTerm("");
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (statusRef.current && !statusRef.current.contains(event.target)) {
                setStatusDropdownOpen(false);
            }
            if (contactsRef.current && !contactsRef.current.contains(event.target)) {
                setContactsDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Reset selected contacts when privacy changes
    useEffect(() => {
        if (privacy !== "private") {
            setSelectedContacts([]);
            setContactsDropdownOpen(false);
        }
    }, [privacy]);

    return (
        <div className="bg-white border rounded-lg p-4 shadow-sm">
            <div className="flex items-center space-x-3 mb-3">
                <img
                    src={adminProfile?.profileUrl}
                    alt="User"
                    className="w-10 h-10 rounded-full"
                />
                <div className="flex-1">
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

            {/* Contact Selection for Private Posts */}
            {privacy === "private" && (
                <div className="mb-3">
                    <div className="relative" ref={contactsRef}>
                        <button
                            onClick={() => setContactsDropdownOpen(!contactsDropdownOpen)}
                            className="flex items-center justify-between w-full p-2 text-sm border border-gray-300 rounded-lg hover:border-secondary2 transition-colors"
                        >
                            <span className="text-gray-600">
                                {selectedContacts.length > 0 
                                    ? `${selectedContacts.length} contact${selectedContacts.length > 1 ? 's' : ''} selected`
                                    : "Select contacts to share with"
                                }
                            </span>
                            <HiChevronDown className="w-4 h-4" />
                        </button>

                        {contactsDropdownOpen && (
                            <div className="absolute z-30 left-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg w-full max-h-60 overflow-hidden">
                                {/* Search Input */}
                                <div className="p-2 border-b border-gray-200">
                                    <div className="relative">
                                        <HiSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Search contacts..."
                                            className="w-full pl-8 pr-3 py-1 text-sm border border-gray-300 rounded outline-none focus:border-secondary2"
                                            value={contactSearchTerm}
                                            onChange={(e) => setContactSearchTerm(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Contacts List */}
                                <div className="max-h-40 overflow-y-auto">
                                    {loadingContacts ? (
                                        <div className="p-3 text-center text-sm text-gray-500">Loading contacts...</div>
                                    ) : filteredContacts.length > 0 ? (
                                        filteredContacts.map((contact) => (
                                            <button
                                                key={contact._id}
                                                className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center justify-between"
                                                onClick={() => handleContactSelect(contact)}
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <img
                                                        src={contact.profileUrl || '/default-avatar.png'}
                                                        alt={contact.name || `${contact.firstName} ${contact.lastName}`}
                                                        className="w-6 h-6 rounded-full"
                                                    />
                                                    <span>{contact.name || `${contact.firstName} ${contact.lastName}`}</span>
                                                </div>
                                                {selectedContacts.find(c => c._id === contact._id) && (
                                                    <div className="w-4 h-4 bg-secondary2 rounded-full flex items-center justify-center">
                                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                                    </div>
                                                )}
                                            </button>
                                        ))
                                    ) : (
                                        <div className="p-3 text-center text-sm text-gray-500">
                                            {contactSearchTerm ? "No contacts found" : "No contacts available"}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Selected Contacts Tags */}
                    {selectedContacts.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                            {selectedContacts.map((contact) => (
                                <div
                                    key={contact._id}
                                    className="flex items-center gap-1 bg-secondary2 bg-opacity-10 text-secondary2 px-2 py-1 rounded-full text-xs"
                                >
                                    <span>{contact.name || `${contact.firstName} ${contact.lastName}`}</span>
                                    <button
                                        onClick={() => removeSelectedContact(contact._id)}
                                        className="hover:bg-secondary2 hover:text-white rounded-full p-0.5 transition-colors"
                                    >
                                        <HiX className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            <textarea
                rows="3"
                className="w-full text-sm border-2 rounded-xl p-2 outline-none hover:border-secondary2"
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
                </div>

                <button
                    disabled={uploading || (!text && mediaFiles.length === 0) || (privacy === "private" && selectedContacts.length === 0)}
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
