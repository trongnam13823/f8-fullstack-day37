import { useEffect, useState } from "react";
import placeholder from "../../assets/images/placeholder-avatar.png";

export const EditAvatar = () => {
  const [preview, setPreview] = useState(placeholder);
  const [file, setFile] = useState(null);

  useEffect(() => {
    let blobUrl;

    if (file) {
      blobUrl = URL.createObjectURL(file);
      setPreview(blobUrl);
    }

    // cleanup khi unmount hoặc khi chọn file mới
    return () => {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, [file]);

  return (
    <div style={{ textAlign: "center" }}>
      <label style={{ cursor: "pointer", display: "inline-block" }}>
        <img
          src={preview}
          alt="avatar preview"
          width={150}
          height={150}
          style={{ borderRadius: "50%", objectFit: "cover" }}
        />
        <p>Click để chọn ảnh</p>
        <input
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => setFile(e.target.files[0])}
        />
      </label>
    </div>
  );
};
