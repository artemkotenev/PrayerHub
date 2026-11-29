"use client";

import { useState, useMemo } from "react";
import { createClient } from "@/utils/supabase/client";

export default function ApproveButton({
  testimonyId,
}: {
  testimonyId: number;
}) {
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState(false);

  const onApprove = async () => {
    setLoading(true);
    const { error } = await supabase
      .from("testimonies")
      .update({ status: "approved" })
      .eq("id", testimonyId);

    setLoading(false);
    if (error) {
      alert(error.message);
    } else {
      alert("Testimony approved!");
      // simple refresh
      window.location.reload();
    }
  };

  return (
    <button
      onClick={onApprove}
      disabled={loading}
      className="mt-3 px-4 py-1 bg-[#1F8E49] text-white rounded-full hover:bg-[#d8a45c] focus:outline-none 
                     focus:ring-2 focus:ring-[#d8a45c] transition"
    >
      {loading ? "…" : "Approve"}
    </button>
  );
}
