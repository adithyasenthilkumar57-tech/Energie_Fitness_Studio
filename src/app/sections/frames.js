// This file generates a placeholder array of 240 frames.
// In a production setup, replace these paths with the actual frame image URLs.
export const frames = Array.from({ length: 240 }, (_, i) => ({
  src: `/frames/frame_${String(i).padStart(3, '0')}.jpg`
}));
