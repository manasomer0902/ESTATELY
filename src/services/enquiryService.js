
import { supabase } from "../lib/supabaseClient";

export const createEnquiry = async (enquiry) => {
  const enquiryData = {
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
  };

  // Save the enquiry first. This is the primary operation.
  const { error } = await supabase
    .from("enquiries")
    .insert(enquiryData);

  if (error) {
    console.error("Supabase enquiry insert error:", error);
    throw error;
  }

  // Send an email notification separately.
  // Notification failure must not make a saved enquiry look unsuccessful.
  try {
    const { error: notificationError } = await supabase.functions.invoke(
      "send-notification",
      {
        body: {
          type: "enquiry",
          data: {
            name: enquiryData.name,
            email: enquiryData.email,
            phone: enquiryData.phone,
            enquiryType: enquiryData.enquiry_type,
            property: enquiryData.property,
            propertyType: enquiryData.property_type,
            message: enquiryData.message,
          },
        },
      }
    );

    if (notificationError) {
      console.error("Enquiry email notification failed:", notificationError);
    }
  } catch (notificationError) {
    console.error("Enquiry email notification failed:", notificationError);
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
