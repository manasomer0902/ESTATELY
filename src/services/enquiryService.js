
import { supabase } from "../lib/supabaseClient";

export const createEnquiry = async (enquiry) => {
  const { error } = await supabase.from("enquiries").insert({
    name: enquiry.name.trim(),
    email: enquiry.email?.trim() || null,
    phone: enquiry.phone.trim(),
    enquiry_type: enquiry.enquiryType || "General Enquiry",
    property:
      enquiry.property?.trim() ||
      enquiry.propertyTitle?.trim() ||
      enquiry.propertySlug?.trim() ||
      null,
    property_type: enquiry.propertyType?.trim() || null,
    message: enquiry.message?.trim() || null,
    status: "new",
  });

  if (error) {
    console.error("Supabase enquiry insert error:", error);
    throw error;
  }

  return true;
};

export const getEnquiries = async () => {
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
};

export const updateEnquiryStatus = async (id, status) => {
  const { data, error } = await supabase
    .from("enquiries")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
};

export const deleteEnquiry = async (id) => {
  const { error } = await supabase
    .from("enquiries")
    .delete()
    .eq("id", id);

  if (error) throw error;
};

// Listen for new enquiries and changes made by admins.
export const subscribeToEnquiries = (onChange) => {
  const channel = supabase
    .channel("admin-enquiries-live")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "enquiries",
      },
      (payload) => onChange(payload)
    )
    .subscribe((status) => {
      if (status === "CHANNEL_ERROR") {
        console.error("Enquiries realtime subscription failed.");
      }
    });

  return () => {
    supabase.removeChannel(channel);
  };
};
