// components/RejectButton.tsx
"use client";

import { useState, useMemo } from "react";
import { createClient } from "@/utils/supabase/client";

export default function RejectButton({
  testimonyId,
}: {
  testimonyId: number;
}) {
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState(false);

  const onReject = async () => {
    if (
      !confirm(
        "Are you sure you want to reject (and delete) this testimony?"
      )
    ) {
      return;
    }
    setLoading(true);
    const { error } = await supabase
      .from("testimonies")
      .delete()
      .eq("id", testimonyId);
    setLoading(false);
    if (error) {
      alert("Failed to delete: " + error.message);
    } else {
      // refresh the page so the card disappears
      window.location.reload();
    }
  };

  return (
    <button
      onClick={onReject}
      disabled={loading}
      className="mt-3 px-4 py-1 bg-[#c81c3c] text-white rounded-full hover:bg-[#d8a45c] focus:outline-none 
                     focus:ring-2 focus:ring-[#d8a45c] transition"
    >
      {loading ? "…" : "Reject"}
    </button>
  );
}
