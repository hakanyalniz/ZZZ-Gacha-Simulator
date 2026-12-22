import { VideoOverlay } from "../components/VideoOverlay/VideoOverlay";

export function gachaAnimationInitialize() {
  const container = document.querySelector("#video-overlay");
  const video = container?.querySelector("video");
  const button = document.querySelector("#play-video");

  if (
    container instanceof HTMLElement &&
    video instanceof HTMLVideoElement &&
    button instanceof HTMLButtonElement
  ) {
    const videoOverlay = VideoOverlay({
      container,
      video,
    });

    button.addEventListener("click", videoOverlay.open);
  }
}
