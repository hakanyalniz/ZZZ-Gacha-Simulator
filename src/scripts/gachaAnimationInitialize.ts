import { VideoOverlay } from "../components/VideoOverlay/VideoOverlay";

export function gachaAnimationInitialize() {
  const container = document.querySelector("#video-overlay");
  const video = container?.querySelector("video");
  const singlePullButton = document.querySelector("#single-pull");
  const tenPullButton = document.querySelector("#ten-pull");

  if (
    container instanceof HTMLElement &&
    video instanceof HTMLVideoElement &&
    singlePullButton instanceof HTMLButtonElement &&
    tenPullButton instanceof HTMLButtonElement
  ) {
    const videoOverlay = VideoOverlay({
      container,
      video,
    });

    singlePullButton.addEventListener("click", videoOverlay.open);
    tenPullButton.addEventListener("click", videoOverlay.open);
  }
}
