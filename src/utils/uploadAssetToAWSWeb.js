import { uploadPost } from '../utils/apiHelper';

export const uploadAssetToAWSWeb = async (file) => {
  try {
    const fileType = file.name.split('.').pop();
    const isVideo = ['mp4', 'mov', 'avi'].includes(fileType.toLowerCase());
    const isText = ['txt', 'json'].includes(fileType.toLowerCase());

    const contentType = isVideo
      ? `video/${fileType}`
      : isText
      ? 'text/plain'
      : `image/${fileType}`;

    const key = `uploads/${Date.now()}_${file.name}`;

    const payload = { key, content: contentType };
    
    const response = await uploadPost(payload);

    let signedUrl = '';
    if (typeof response === 'string' && response.startsWith('http')) {
      signedUrl = response;
    } else if (response?.data) {
      signedUrl = response.data;
    } else {
      throw new Error('Invalid signed URL response');
    }

    // Actual upload to S3
    const res = await fetch(signedUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': contentType,
        'x-amz-acl': 'public-read',
      },
      body: file,
    });

    if (res.status !== 200) {
      const errorText = await res.text();
      throw new Error(`Upload failed: ${errorText}`);
    }

    const finalUrl = signedUrl.split('?')[0];
    return finalUrl;
  } catch (err) {
    console.error('Upload Error:', err);
    throw err;
  }
};
