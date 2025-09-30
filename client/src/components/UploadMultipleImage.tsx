import React, { useState } from 'react';
import axios from 'axios';

export default function UploadMultipleImage() {
  const [urls, setUrls] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const saveImage = async () => {
    if (files.length === 0) {
      alert('Chưa chọn file');
      return;
    }

    try {
      const uploadPromises = files.map(async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', 're_upload'); 

        const response = await axios.post(
          'https://api.cloudinary.com/v1_1/dwfdsigct/image/upload',
          formData
        );
        return response.data.secure_url;
      });

      const uploadedUrls = await Promise.all(uploadPromises);
      setUrls(uploadedUrls);
      console.log('Uploaded URLs:', uploadedUrls);
    } catch (error: any) {
      console.error(
        'Lỗi upload:',
        error.response ? error.response.data : error
      );
    }
  };

  return (
    <div>
      <input type="file" multiple onChange={handleChange} /><br />
      <button onClick={saveImage}>Upload</button>

      {urls.length > 0 && (
        <div>
          <p>Ảnh đã upload:</p>
          {urls.map((url, index) => (
            <img
              key={index}
              src={url}
              alt={`Uploaded ${index}`}
              style={{ width: '200px', margin: '10px' }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
