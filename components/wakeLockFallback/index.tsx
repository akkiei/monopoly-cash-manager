import React, { useEffect } from "react";

const useWakeLockFallback = () => {
  useEffect(() => {
    let videoElement: HTMLVideoElement | null = null;
      const silentVideoURI = "";
    const playSilentVideo = () => {
      videoElement = document.createElement("video");
      videoElement.src = silentVideoURI;
      videoElement.loop = true;
      videoElement.muted = true;
      videoElement.style.position = "absolute";
      videoElement.style.width = "1px";
      videoElement.style.height = "1px";
      videoElement.style.opacity = "0";
      document.body.appendChild(videoElement);

      videoElement
        .play()
        .then(() => {
          console.log("Silent video is playing to keep the screen awake");
        })
        .catch((error) => {
          console.error("Failed to play silent video:", error);
        });
    };

    const stopSilentVideo = () => {
      if (videoElement) {
        videoElement.pause();
        videoElement.remove();
        videoElement = null;
        console.log("Silent video stopped");
      }
    };

    // Play silent video when the component mounts
    playSilentVideo();

    // Stop silent video when the component unmounts
    return () => {
      stopSilentVideo();
    };
  }, []);
};

const WakeLockFallback: React.FC = () => {
  useWakeLockFallback();

  return <></>;
};

export default WakeLockFallback;
