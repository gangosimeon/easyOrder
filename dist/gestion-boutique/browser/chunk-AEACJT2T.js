// src/app/core/utils/cloudinary.util.ts
function cloudinaryThumb(url, width, height = width) {
  if (!url)
    return "";
  const marker = "/image/upload/";
  const idx = url.indexOf(marker);
  if (idx === -1)
    return url;
  const insertAt = idx + marker.length;
  const transform = `w_${width},h_${height},c_fill,q_auto,f_auto/`;
  return url.slice(0, insertAt) + url.slice(insertAt);
}

export {
  cloudinaryThumb
};
//# debugId=3810730c-8d4d-5c1a-aa48-de3d05526742
//# sourceMappingURL=chunk-AEACJT2T.js.map
