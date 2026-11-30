const isCloudinary = (url) => typeof url === "string" && url.includes("res.cloudinary.com");

// Drops any existing transformation and asks Cloudinary for a resized, modern-format image.
export function cldImage(url, width) {
  if (!isCloudinary(url)) return url;
  return url.replace(
    /\/image\/upload\/(?:[^/]+\/)?(v\d+\/)/,
    `/image/upload/f_auto,q_auto,c_limit,w_${width}/$1`
  );
}

// Short, muted, 720p loop instead of the full-size source file.
export function cldVideo(url) {
  if (!isCloudinary(url)) return url;
  return url
    .replace(/\/video\/upload\/(v\d+\/)/, "/video/upload/q_auto:eco,w_1280,c_limit,du_15,ac_none/$1")
    .replace(/\.mov$/, ".mp4");
}
