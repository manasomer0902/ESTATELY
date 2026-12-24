
import { supabase } from "../lib/supabaseClient";

const BUCKET_NAME = "property-images";
const MAX_IMAGE_SIZE = 20 * 1024 * 1024;

const getFileExtension = (file) => {
  const extensions = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };

  return extensions[file.type];
};

export const uploadPropertyImage = async (file) => {
  if (!file) {
    throw new Error("No image file provided.");
  }

  const extension = getFileExtension(file);

  if (!extension) {
    throw new Error("Only JPG, PNG and WEBP images are supported.");
  }

  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error("Image size cannot exceed 20 MB.");
  }

  const filePath = `properties/${crypto.randomUUID()}.${extension}`;

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) throw error;

  const { data: publicUrlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(data.path);

  return {
    path: data.path,
    url: publicUrlData.publicUrl,
  };
};

export const uploadPropertyImages = async (files = []) => {
  const uploadedImages = [];

  for (const file of files) {
    const uploaded = await uploadPropertyImage(file);
    uploadedImages.push(uploaded);
  }

  return uploadedImages;
};

export const deletePropertyImages = async (paths = []) => {
  const validPaths = paths.filter(Boolean);

  if (!validPaths.length) return;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .remove(validPaths);

  if (error) throw error;
};

export const getStoragePathFromUrl = (url) => {
  if (!url) return null;

  const marker = `/storage/v1/object/public/${BUCKET_NAME}/`;
  const markerIndex = url.indexOf(marker);

  if (markerIndex === -1) return null;

  return decodeURIComponent(
    url.slice(markerIndex + marker.length).split("?")[0]
  );
};
