import { supabase } from "../lib/supabaseClient";

// Submit customer feedback for admin approval.
export const createFeedback = async (feedback) => {
  const { data, error } = await supabase
    .from("feedback")
    .insert({
      name: feedback.name.trim(),
      location: feedback.location?.trim() || null,
      rating: Number(feedback.rating),
      review: feedback.review.trim(),
      status: "pending",
    })
    .select()
    .single();

  if (error) throw error;

  return data;
};

// Fetch only approved feedback for the public website.
export const getApprovedFeedback = async () => {
  const { data, error } = await supabase
    .from("feedback")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
};

// Fetch all feedback for the admin dashboard.
export const getAllFeedback = async () => {
  const { data, error } = await supabase
    .from("feedback")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
};

// Approve or reject feedback.
export const updateFeedbackStatus = async (id, status) => {
  const { data, error } = await supabase
    .from("feedback")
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

// Delete feedback.
export const deleteFeedback = async (id) => {
  const { error } = await supabase
    .from("feedback")
    .delete()
    .eq("id", id);

  if (error) throw error;
};
