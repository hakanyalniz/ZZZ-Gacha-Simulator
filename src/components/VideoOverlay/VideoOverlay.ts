import type { VideoOverlayConfig } from "./VideoOverlay.types";

export function VideoOverlay({ container, video }: VideoOverlayConfig) {
  console.log("video overlay");

  function open() {
    console.log("open");

    container.hidden = false;
    video.currentTime = 0;

    video.play().catch(console.error);
  }

  function close() {
    console.log("close");

    video.pause();
    video.currentTime = 0;
    container.hidden = true;
  }

  container.addEventListener("click", close);

  return {
    open,
    close,
  };
}
