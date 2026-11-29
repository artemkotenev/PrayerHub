"use client";

import { useRef, useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function BackgroundUpload({ userId, onUpload }: { userId: string, onUpload: (url: string) => void }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    const supabase = createClient();
    const fileExt = file.name.split('.').pop();
    const filePath = `${userId}.${fileExt}`;

    // Upload to Supabase Storage (backgrounds bucket)
    const { error: uploadError } = await supabase.storage
      .from("backgrounds")
      .upload(filePath, file, { upsert: true });
    if (uploadError) {
      setError("Failed to upload image");
      setUploading(false);
      return;
    }

    // Get public URL
    const { data } = supabase.storage.from("backgrounds").getPublicUrl(filePath);
    const publicUrl = data?.publicUrl;
    if (!publicUrl) {
      setError("Failed to get image URL");
      setUploading(false);
      return;
    }

    // Update profile
    const { error: updateError } = await supabase
      .from("profiles")
      .update({ background_url: publicUrl })
      .eq("id", userId);
    if (updateError) {
      setError("Failed to update profile");
      setUploading(false);
      return;
    }

    setUploading(false);
    onUpload(publicUrl);
  };

  return (
    <div className="flex flex-col items-center mt-2">
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        className="hidden"
        onChange={handleFileChange}
      />
      <button
        className="px-4 py-2 bg-[#C41E3A] text-white rounded-full hover:bg-[#d3a45f] transition-colors"
        onClick={() => fileInputRef.current?.click()}
        disabled={uploading}
      >
        {uploading ? "Uploading..." : "Upload New Background"}
      </button>
      {error && <div className="text-red-500 mt-2 text-sm">{error}</div>}
    </div>
  );
} 