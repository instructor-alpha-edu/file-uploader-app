import { useState, useEffect, useRef } from "react";
import { axiosInstance } from "./services/axios";
import Image from "./components/Image";
import Loader from "./components/Loader";
import "./assets/css/style.css";

function App() {
  const [files, setFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const ref = useRef();

  function handleClick() {
    ref.current.click();
  }

  async function fetchFiles() {
    try {
      setIsLoading(true);
      const res = await axiosInstance.get("/files");
      setFiles(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function uploadImage(e) {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("caption", caption);
      formData.append("test-file", image);

      await axiosInstance.post("/files", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      fetchFiles();
      setCaption("");
      setImage(null);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <div className="container">
      <div className="block sidebar">
        <form onSubmit={uploadImage} className="form">
          <input
            type="file"
            style={{ display: "none" }}
            onChange={e => setImage(e.target.files[0])}
            ref={ref}
          />
          <div className="file-btn" onClick={handleClick}>
            Выбрать изображение
          </div>
          <input
            type="text"
            placeholder="Введите подпись изображения"
            value={caption}
            onChange={e => setCaption(e.target.value)}
            className="input-text"
          />
          <input type="submit" value="Загрузить" className="file-btn" />
        </form>
      </div>
      <div className="block files">
        {isLoading ? (
          <Loader />
        ) : (
          <div className="file-list">
            {files.map(file => (
              <Image key={file._id} caption={file.caption} filename={file.filename} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
