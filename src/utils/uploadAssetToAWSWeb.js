import { uploadPost } from '../utils/apiHelper';

export const uploadAssetToAWSWeb = async (file) => {
  try {
    const fileType = file.name.split('.').pop().toLowerCase();

    let contentType = 'application/octet-stream';

    if (['mp4', 'mov', 'avi'].includes(fileType)) {
      contentType = `video/${fileType}`;
    } else if (['txt', 'json'].includes(fileType)) {
      contentType = 'text/plain';
    } else if (fileType === 'svg') {
      contentType = 'image/svg+xml';
    } else if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(fileType)) {
      contentType = `image/${fileType === 'jpg' ? 'jpeg' : fileType}`;
    }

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
