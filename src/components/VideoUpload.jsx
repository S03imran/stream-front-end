import React, { useState } from "react";
import logo from "../assets/Upload.png";
import axios from "axios";
function VideoUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [meta, setMeta] = useState({
    title: "",
    description: "",
  });
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  function handleFileChange(event) {
    console.log(event.target.files[0]);
    setSelectedFile(event.target.files[0]);
  }

  function formFieldChange(event) {
    console.log(event.target.name);
    console.log(event.target.value);
    setMeta({ ...meta, [event.target.name]: event.target.value });
  }

  function handleForm(event) {
    event.preventDefault();
    console.log(meta);
    if (!selectedFile) {
      alert("Please select a file to upload");
    }
    // console.log(event.target.title.value);
    // console.log(event.target.description.value);
    // console.log("Button clicked");
    // console.log(selectedFile);

    //submit the file to the server
    saveVideoToServer(selectedFile, meta);
  }

  async function saveVideoToServer(video, videoMetaData) {
    setUploading(true);
    //api call
    try {
      let formData = new FormData();
      formData.append("title", videoMetaData.title);
      formData.append("description", videoMetaData.description);
      formData.append("file", selectedFile);
      let response = await axios.post(
        `http://localhost:8080/api/vi/videos`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          onUploadProgress: (progressEvent) => {
            const progress = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setProgress(progress);
            //console.log(progressEvent);
          },
        }
      );
      console.log(response);
      setMessage("Video uploaded successfully " + response.data.videoId);
      setUploading(false);
    } catch (error) {
      console.log(error);
      setMessage("Error uploading video");
      setUploading(false);
    }
  }

  return (
    <div>
      <form onSubmit={handleForm}>
        <label>
          <span>Upload Video</span>
          <input name="file" onChange={handleFileChange} type="file" />
        </label>
        <br />
        <br />
        <label>Title</label>
        <input
          onChange={formFieldChange}
          name="title"
          type="text"
          placeholder="Enter title"
        />
        <br />
        <br />
        <label>Description</label>
        <input
          onChange={formFieldChange}
          name="description"
          type="text"
          placeholder="Enter description"
        />
        <button onSubmit={handleForm} type="submit">
          Upload
        </button>
      </form>
      {message && (
        <p style={{ color: message.includes("Error") ? "red" : "green" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default VideoUpload;
