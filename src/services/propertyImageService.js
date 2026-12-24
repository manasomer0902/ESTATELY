
import { supabase } from "../lib/supabaseClient";

const BUCKET_NAME = "property-images";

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

  if (file.size > 20 * 1024 * 1024) {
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

  return publicUrlData.publicUrl;
};

export const uploadPropertyImages = async (files = []) => {
  const uploadedImages = [];

  for (const file of files) {
    const imageUrl = await uploadPropertyImage(file);
    uploadedImages.push(imageUrl);
  }

  return uploadedImages;
};
