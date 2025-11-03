import React, { useEffect, useRef } from "react";
import videojs from "video.js";
import Hls from "hls.js";
import "video.js/dist/video-js.css";
import { preload } from "react-dom";

function VideoPlayer({ src }) {
  const videoRef = useRef(null);
  const playerRef = useRef(null);

  useEffect(() => {
    //for init

    playerRef.current = videojs(videoRef.current, {
      autoplay: true,
      muted: true,
      preload: "auto",
      controls: true,
    });

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(videoRef.current);
      hls.on(Hls.Events.MANIFEST_PARSED, function () {
        videoRef.current.play();
      });
    } else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
      videoRef.current.src = src;
      videoRef.current.addEventListener("canplay", () => {
        videoRef.current.play();
      });
    } else {
      console.error("Video format not supported");
      toast.error("Video format not supported");
    }
  }, [src]);
  return (
    <div>
      <div data-vjs-player>
        <video
          ref={videoRef}
          style={{ width: "100%", height: "500px" }}
          className="video-js
          vjs-control-bar"
        />
      </div>
    </div>
  );
}

export default VideoPlayer;
