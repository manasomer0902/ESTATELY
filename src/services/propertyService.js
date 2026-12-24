
import { supabase } from "../lib/supabaseClient";

// Convert Supabase database fields into the existing React property format.
export const mapPropertyFromDatabase = (property) => ({
  ...property,
  propertyType: property.property_type,
  areaSqFt: Number(property.area_sq_ft),
  locationDetails: property.location_details || {},
  createdAt: property.created_at,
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
});

// Fetch all properties available to the current user.
export const getProperties = async () => {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data || []).map(mapPropertyFromDatabase);
};

// Fetch publicly published properties.
export const getPublishedProperties = async () => {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data || []).map(mapPropertyFromDatabase);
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
    .update(mapPropertyToDatabase(property))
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
