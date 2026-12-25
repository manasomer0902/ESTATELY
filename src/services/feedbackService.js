
import { supabase } from "../lib/supabaseClient";

export const createFeedback = async (feedback) => {
  const { error } = await supabase.from("feedback").insert({
    name: feedback.name.trim(),
    location: feedback.location?.trim() || null,
    rating: Number(feedback.rating),
    review: feedback.review.trim(),
    status: "pending",
  });

  if (error) throw error;

  return true;
};

export const getApprovedFeedback = async () => {
  const { data, error } = await supabase
    .from("feedback")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
};

export const getAllFeedback = async () => {
  const { data, error } = await supabase
    .from("feedback")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
};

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

export const deleteFeedback = async (id) => {
  const { error } = await supabase
    .from("feedback")
    .delete()
    .eq("id", id);

  if (error) throw error;
};

// Listen for feedback changes.
// Each subscriber reloads data according to its own RLS permissions.
export const subscribeToFeedback = (onChange) => {
  const channel = supabase
    .channel(`feedback-live-${Math.random().toString(36).slice(2)}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "feedback",
      },
      (payload) => onChange(payload)
    )
    .subscribe((status) => {
      if (status === "CHANNEL_ERROR") {
        console.error("Feedback realtime subscription failed.");
      }
    });

  return () => {
    supabase.removeChannel(channel);
  };
};
