import { useState } from "react";
import { axiosInstance } from "../services/axios";

export default function Image({ caption, filename }) {
  const [isFullPage, setIsFullPage] = useState(false);

  if (isFullPage) {
    return (
      <div className="full-container" onClick={() => setIsFullPage(false)}>
        <img
          src={`${axiosInstance.defaults.baseURL}/images/${filename}`}
          alt={filename}
          className="full-img"
        />
      </div>
    );
  }

  return (
    <div className="file" onClick={() => setIsFullPage(true)}>
      <img
        src={`${axiosInstance.defaults.baseURL}/images/${filename}`}
        alt={filename}
        className="file-img"
      />
      <p className="file-name">{caption}</p>
    </div>
  );
}
