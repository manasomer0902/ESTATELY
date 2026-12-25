
import { supabase } from "../lib/supabaseClient";

import {
  uploadPropertyImage,
  uploadPropertyImages,
  deletePropertyImages,
  getStoragePathFromUrl,
} from "./propertyImageService";


let propertyChannelSequence = 0;

// Subscribe to property changes across the website.
export const subscribeToProperties = (onChange) => {
  propertyChannelSequence += 1;

  const channel = supabase
    .channel(`properties-live-${propertyChannelSequence}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "properties",
      },
      onChange
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
};


// Convert Supabase database fields into the existing React property format.
export const mapPropertyFromDatabase = (property) => ({
  ...property,
  propertyType: property.property_type,
  areaSqFt: Number(property.area_sq_ft),
  locationDetails: property.location_details || {},
  createdAt: property.created_at,
  verificationStatus: property.verification_status || "pending",
});

// Convert React property fields into Supabase database fields.
export const mapPropertyToDatabase = (property) => ({
  slug: property.slug,
  title: property.title,
  location: property.location,
  city: property.city,
  property_type: property.propertyType,
  price: Number(property.price),
  bedrooms: Number(property.bedrooms) || 0,
  bathrooms: Number(property.bathrooms) || 0,
  area_sq_ft: Number(property.areaSqFt) || 0,
  image: property.image || null,
  gallery: property.gallery || [],
  featured: Boolean(property.featured),
  badge: property.badge || null,
  description: property.description || "",
  amenities: property.amenities || [],
  location_details: property.locationDetails || {},
  published: Boolean(property.published),
  verification_status: property.verificationStatus || "pending",
});

// Fetch all properties available to the current user (admin).
export const getProperties = async () => {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data || []).map(mapPropertyFromDatabase);
};

// Fetch only published properties for the public website.
export const getPublishedProperties = async () => {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data || []).map(mapPropertyFromDatabase);
};

// Fetch published and featured properties for the homepage.
export const getFeaturedPublishedProperties = async () => {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("published", true)
    .eq("featured", true)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data || []).map(mapPropertyFromDatabase);
};

// Fetch one published property using its URL slug.
export const getPublishedPropertyBySlug = async (slug) => {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) throw error;

  return data ? mapPropertyFromDatabase(data) : null;
};

// Add a property.
export const createProperty = async (property) => {
  const { data, error } = await supabase
    .from("properties")
    .insert(mapPropertyToDatabase(property))
    .select()
    .single();

  if (error) throw error;

  return mapPropertyFromDatabase(data);
};

// Update a property.
export const updateProperty = async (id, property) => {
  const { data, error } = await supabase
    .from("properties")
    .update({
      ...mapPropertyToDatabase(property),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return mapPropertyFromDatabase(data);
};

// Delete a property.
export const deleteProperty = async (id) => {
  const { error } = await supabase
    .from("properties")
    .delete()
    .eq("id", id);

  if (error) throw error;
};

// Save a property with permanent Supabase Storage images.
export const savePropertyWithImages = async (
  property,
  existingProperty = null
) => {
  const uploadedPaths = [];

  try {
    let mainImageUrl = property.image;
    let galleryUrls = [...(property.gallery || [])];

    if (property.imageFile) {
      const uploaded = await uploadPropertyImage(property.imageFile);

      mainImageUrl = uploaded.url;
      uploadedPaths.push(uploaded.path);
    }

    if (property.galleryFiles?.length) {
      const uploadedGallery = await uploadPropertyImages(
        property.galleryFiles
      );

      uploadedPaths.push(...uploadedGallery.map((item) => item.path));

      galleryUrls = [
        ...galleryUrls.filter((url) => !url.startsWith("blob:")),
        ...uploadedGallery.map((item) => item.url),
      ];
    }

    const propertyToSave = {
      ...property,
      image: mainImageUrl,
      gallery: galleryUrls,
    };

    delete propertyToSave.imageFile;
    delete propertyToSave.galleryFiles;
    delete propertyToSave.id;
    delete propertyToSave.createdAt;

    const savedProperty = existingProperty
      ? await updateProperty(existingProperty.id, propertyToSave)
      : await createProperty(propertyToSave);

    if (existingProperty) {
      const oldUrls = [
        ...(existingProperty.image ? [existingProperty.image] : []),
        ...(existingProperty.gallery || []),
      ];

      const newUrls = [
        ...(savedProperty.image ? [savedProperty.image] : []),
        ...(savedProperty.gallery || []),
      ];

      const removedPaths = oldUrls
        .filter((url) => !newUrls.includes(url))
        .map(getStoragePathFromUrl)
        .filter(Boolean);

      if (removedPaths.length) {
        try {
          await deletePropertyImages(removedPaths);
        } catch (cleanupError) {
          console.error("Old property image cleanup failed:", cleanupError);
        }
      }
    }

    return savedProperty;
  } catch (error) {
    if (uploadedPaths.length) {
      try {
        await deletePropertyImages(uploadedPaths);
      } catch (cleanupError) {
        console.error("Uploaded image cleanup failed:", cleanupError);
      }
    }

    throw error;
  }
};
