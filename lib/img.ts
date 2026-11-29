/* A resized copy of a still, from the same image service next/image uses (for video posters, which next/image can't do). */
export const poster = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
