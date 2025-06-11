import React, { useEffect, useRef, useState } from 'react';
import Webcam from 'react-webcam';
import Cropper from 'react-easy-crop';
import { getCroppedImg } from '../utils/cropImage';
import { FaImage, FaCamera, FaEye, FaTrash } from 'react-icons/fa';
import filterIcon from '../images/icon/filter_icon.svg';
import arrowDown from '../images/icon/arrow_down.svg';

import { uploadAssetToAWSWeb } from '../utils/uploadAssetToAWSWeb';
import { apiPOST } from '../utils/apiHelper';

function CameraCapture({ onCapture, onClose }) {
  const webcamRef = useRef(null);

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    onCapture(imageSrc);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-white p-4 rounded-xl text-center space-y-3">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          className="rounded-lg"
          videoConstraints={{ facingMode: 'user' }}
        />
        <div className="flex justify-center gap-3">
          <button
            onClick={capture}
            className="text-xs font-medium bg-buttonPrimary hover:bg-buttonPrimary text-white  px-4 py-2 rounded"
          >
            Capture
          </button>
          <button
            onClick={onClose}
            className="text-xs font-medium bg-primary text-black px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function Post() {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);

  const [originalImages, setOriginalImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [postType, setPostType] = useState('text');
  const [privacy, setPrivacy] = useState('public');
  const [location, setLocation] = useState('');
  const [tags, setTags] = useState('');
  const [showCamera, setShowCamera] = useState(false);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [postTypeDropdownOpen, setPostTypeDropdownOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('Public');
  const [selectedPostType, setSelectedPostType] = useState('Image');
  const statusOptions = ['Public', 'friends-only', 'Private'];
  const postTypeOptions = ['Image', 'Text', 'Video'];

  //   aws

  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    try {
      const url = await uploadAssetToAWSWeb(file);
      setPreviewUrl(url);
    } catch (err) {
      alert('Upload failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const onCropComplete = (_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const fileURLs = files.map((file) => URL.createObjectURL(file));
    setOriginalImages(fileURLs);
    setCurrentImageIndex(0);
    setImage(null); // reset final image
  };

  // ✅ Crop & upload utility
  const generateCroppedImage = async () => {
    try {
      const currentImg = originalImages[currentImageIndex];
      const cropped = await getCroppedImg(currentImg, croppedAreaPixels);

      // ✅ Upload to AWS
      const blob = await fetch(cropped).then((r) => r.blob());
      const file = new File([blob], 'cropped.jpg', { type: blob.type });
      const awsUrl = await uploadAssetToAWSWeb(file);

      setImage(awsUrl);
      setOriginalImages([]);
    } catch (error) {
      console.error('Error cropping/uploading image:', error);
      alert('Image crop/upload failed');
    }
  };

  const handleCameraCapture = (image) => {
    setOriginalImages([image]);
    setCurrentImageIndex(0);
    setImage(null);
  };

  const handleRemoveImage = () => {
    setImage(null);
    setOriginalImages([]);
  };

  const handleRecropImage = () => {
    setOriginalImages([image]);
    setCurrentImageIndex(0);
    setImage(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
  };

  const handlePost = async () => {
    const postData = {
      caption,
      postType,
      privacy,
      location,
      tags: tags.split(',').map((t) => t.trim()),
      images: image ? [image] : [],
    };

    try {
      const response = await apiPOST('/posts/create-post-admin', postData);
      console.log(response, postData);
      if (response.status === 201) {
        toast.success('Post uploaded successfully');
        setCaption('');
        setPostType('text');
        setPrivacy('public');
        setLocation('');
        setTags('');
        setImage(null);
      } else {
        toast.error('Failed to post.');
      }
    } catch (error) {
      console.log(error);
    }
    console.log('Post Data:', postData);
  };

  const statusRef = useRef(null);
  const postTypeRef = useRef(null);


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        statusRef.current &&
        !statusRef.current.contains(event.target)
      ) {
        setStatusDropdownOpen(false);
      }

      if (
        postTypeRef.current &&
        !postTypeRef.current.contains(event.target)
      ) {
        setPostTypeDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  return (
    <div className="m-4 p-4 bg-white rounded-xl shadow-md space-y-4">
      {originalImages.length > 0 && (
        <div className="relative w-full h-60 bg-black">
          <Cropper
            image={originalImages[currentImageIndex]}
            crop={crop}
            zoom={zoom}
            aspect={4 / 3}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />

          <button
            onClick={generateCroppedImage}
            className="absolute bottom-2 right-2 bg-blue-500 text-white px-3 py-1 rounded"
          >
            Crop &{' '}
            {currentImageIndex === originalImages.length - 1
              ? 'Finish'
              : 'Next'}
          </button>
        </div>
      )}

      <div className="flex items-center gap-3 flex-wrap">
        <label className="text-[#30d5c8]  cursor-pointer flex items-center gap-1 ">
          <FaImage />
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"x
          />
        </label>

        <label
          onClick={() => setShowCamera(true)}
          className="cursor-pointer flex items-center gap-1 text-[#30d5c8] "
        >
          <FaCamera />
        </label>

        {/* Post types */}
        <div className="relative" ref={postTypeRef}>
          {/* <button
            onClick={() => setPostTypeDropdownOpen(!postTypeDropdownOpen)}
            className="w-36 bg-white text-xs  text-textsecondary border flex gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-left"
          >
            <img src={filterIcon} alt="filterIcon" className="w-3" />
            {selectedPostType || 'All Treatments'}
            <img src={arrowDown} alt="arrowDown" />
          </button> */}
          {postTypeDropdownOpen && (
            <div className="absolute z-30 left-0 mt-2 w-36 bg-white border rounded-lg shadow-lg">
              <ul>
                {postTypeOptions.map((status) => (
                  <li
                    key={status}
                    className="px-3 py-2 text-xs hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setSelectedPostType(status);
                      setPostType(status.toLowerCase());
                      setPostTypeDropdownOpen(false);
                    }}
                  >
                    {status}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* new */}

        {/* post Previcess */}
        <div className="relative" ref={statusRef}>
          {/* <button
            onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
            className="w-36 bg-white text-xs  text-textsecondary border flex gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-left"
          >
            <img src={filterIcon} alt="filterIcon" className="w-3" />
            {selectedStatus || 'All Treatments'}
            <img src={arrowDown} alt="arrowDown" />
          </button> */}
          {statusDropdownOpen && (
            <div className="absolute z-30 left-0 mt-2 w-36 bg-white border rounded-lg shadow-lg">
              <ul>
                {statusOptions.map((status) => (
                  <li
                    key={status}
                    className="px-3 py-2 text-xs hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setSelectedStatus(status);
                      setPrivacy(status.toLowerCase());
                      setStatusDropdownOpen(false);
                    }}
                  >
                    {status}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {showCamera && (
        <CameraCapture
          onCapture={handleCameraCapture}
          onClose={() => setShowCamera(false)}
        />
      )}

      <h2 className="font-medium text-black mb-[13px]">
        Caption <span className="text-red-600">*</span>
      </h2>
      <p className="text-[#838383] text-sm font-normal mb-6">
        <textarea
          className={`w-full border-2 rounded-xl p-2 outline-none  
            ${!true
              ? 'bg-gray-100 hover:bg-gray-200'
              : 'hover:border-secondary2'
            }`}
          placeholder="What's on your mind?"
          rows={3}
          value={caption}
          required={true}
          onChange={(e) => setCaption(e.target.value)}
        />
      </p>

      <p className="text-[#838383] text-sm font-normal mb-6">
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className={`w-full border-2 rounded-xl p-2 outline-none  
          ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'
            }`}
        />
      </p>

      <p className="text-[#838383] text-sm font-normal mb-6">
        <input
          type="text"
          placeholder="Hashtags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className={`w-full border-2 rounded-xl p-2 outline-none  
          ${!true ? 'bg-gray-100 hover:bg-gray-200' : 'hover:border-secondary2'
            }`}
        />
      </p>

      

      {image && (
        <div className="relative inline-block">
          <img
            src={image}
            alt="Uploaded"
            className="w-32 h-32 object-cover rounded-md"
          />
          <button
            onClick={handleRecropImage}
            className="absolute top-1 left-1 bg-white p-1 rounded-full shadow text-blue-500"
          >
            <FaEye />
          </button>
          <button
            onClick={handleRemoveImage}
            className="absolute top-1 right-1 bg-white p-1 rounded-full shadow  text-red-500"
          >
            <FaTrash />
          </button>
        </div>
      )}

      <div className='flex justify-center items-center'>
        <button
        onClick={handlePost}
        className="w-70  bg-buttonPrimary  text-white py-2 rounded-lg "
      >
        Post
      </button>
      </div>
    </div>
  );
}

export default Post;
