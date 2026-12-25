
import { supabase } from "../lib/supabaseClient";

export const createFeedback = async (feedback) => {
  const feedbackData = {
    name: feedback.name.trim(),
    location: feedback.location?.trim() || null,
    rating: Number(feedback.rating),
    review: feedback.review.trim(),
    status: "pending",
  };

  // Save feedback first.
  const { error } = await supabase
    .from("feedback")
    .insert(feedbackData);

  if (error) {
    console.error("Supabase feedback insert error:", error);
    throw error;
  }

  // Send the notification separately.
  try {
    const { error: notificationError } = await supabase.functions.invoke(
      "send-notification",
      {
        body: {
          type: "feedback",
          data: {
            name: feedbackData.name,
            location: feedbackData.location,
            rating: feedbackData.rating,
            review: feedbackData.review,
          },
        },
      }
    );

    if (notificationError) {
      console.error("Feedback email notification failed:", notificationError);
    }
  } catch (notificationError) {
    console.error("Feedback email notification failed:", notificationError);
  }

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
    .update({ status })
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
 