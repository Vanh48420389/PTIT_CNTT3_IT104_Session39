import axios from "axios";
import React, { useState } from "react";

export default function UploadImage() {
  const [url, setUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const saveImage = async () => {
    if (!file) {
      alert("Chưa chọn file!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "re_upload"); 

    try {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/dwfdsigct/image/upload",
        formData
      );
      console.log("kết quả trả về", response.data);
      setUrl(response.data.secure_url); 
    } catch (error) {
      console.error("Lỗi upload:", error);
    }
  };

  return (
    <div>
      <h1>Tải ảnh lên Cloudinary</h1>
      <input onChange={handleChange} type="file" /><br />
      <button onClick={saveImage} >Lưu</button>
      <p>Ảnh hiển thị</p>
      {url && <img src={url} alt="Uploaded"  />}
    </div>
  );
}
