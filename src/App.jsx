import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import VideoUpload from "./components/VideoUpload";
import VideoPlayer from "./components/VideoPlayer";
import { Button } from "flowbite-react";

function App() {
  const [videoId, setVideoId] = useState(
    "297a3cfb-ecbd-4633-a629-4b0e313b8e5d"
  );

  const [fieldValue, setFieldValue] = useState(null);

  function playVideo(videoId) {
    setVideoId(videoId);
  }
  return (
    <>
      <div>
        <h1>Welcome to video streaming app</h1>
        <h1>Playing Video</h1>
        {/* <video
          style={{ width: "600px", height: "400px" }}
          //src={`http://localhost:8080/api/vi/videos/stream/range/${videoId}`}
          src="http://localhost:8080/api/vi/videos/297a3cfb-ecbd-4633-a629-4b0e313b8e5d/master.m3u8"
          controls
        ></video> */}

        <div>
          <VideoPlayer
            src={`http://localhost:8080/api/vi/videos/${videoId}/master.m3u8`}
          ></VideoPlayer>
        </div>
        <VideoUpload />

        <div>
          <input
            onChange={(event) => {
              setFieldValue(event.target.value);
            }}
            type="text"
            placeholder="Enter video id here"
            name="video_id_field"
          />
          <Button onClick={() => setVideoId(fieldValue)}>Play</Button>
        </div>
      </div>
    </>
  );
}

export default App;
