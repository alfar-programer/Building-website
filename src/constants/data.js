// constants/data.js
export const VIDEO_DATA = {
  src: "/videos/hero-video.mp4",
  duration: 15,
  overlay: true
};

export const NAV_LINKS = [
  { path: "/", label: "Home" },
  { path: "/projects", label: "Projects" }
];

// Scroll text cues central definition
export const SCROLL_TEXT_CUES = [
  { id: "cue-0", text: "مرحبا!", startY: 0, endY: 450 },
  { id: "cue-1100", text: "نص عند 1100 يظهر ويختفي عند 1150", startY: 750, endY: 1600 },
  { id: "cue-2500", text: "نص جديد عند 2500", startY: 1815, endY: 2650 },
  { id: "cue-4300", text: "نص يظهر عند 4300", startY: 3600, endY: 4720 },
  { id: "cue-5600", text: "نص يظهر عند 5600", startY: 5510, endY: 6140 },
];