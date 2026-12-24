import { supabase } from "../lib/supabaseClient";

// Save a customer enquiry from the public website.
export const createEnquiry = async (enquiry) => {
  const { data, error } = await supabase
    .from("enquiries")
    .insert({
      name: enquiry.name.trim(),
      email: enquiry.email?.trim() || null,
      phone: enquiry.phone.trim(),
      enquiry_type: enquiry.enquiryType || "General Enquiry",
      property_slug: enquiry.propertySlug || null,
      property_title: enquiry.propertyTitle || null,
      property_type: enquiry.propertyType || null,
      message: enquiry.message?.trim() || "",
      status: "new",
    })
    .select()
    .single();

  if (error) throw error;

  return data;
};

// Fetch enquiries for the admin dashboard.
export const getEnquiries = async () => {
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
};

// Update enquiry status.
export const updateEnquiryStatus = async (id, status) => {
  const { data, error } = await supabase
    .from("enquiries")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
};

// Delete an enquiry.
export const deleteEnquiry = async (id) => {
  const { error } = await supabase
    .from("enquiries")
    .delete()
    .eq("id", id);

  if (error) throw error;
};
