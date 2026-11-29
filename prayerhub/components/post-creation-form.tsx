"use client";

import { useState, useRef } from "react";
import { createClient } from "@/utils/supabase/client";
import Image from "next/image";

export default function PostCreationForm({ userId, onPostCreated }: { userId: string, onPostCreated?: () => void }) {
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB");
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError("File must be an image");
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const supabase = createClient();
      const fileExt = file.name.split('.').pop();
      const filePath = `posts/${userId}/${Date.now()}.${fileExt}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("posts")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data } = supabase.storage.from("posts").getPublicUrl(filePath);
      if (!data.publicUrl) throw new Error("Failed to get public URL");
      
      setImageUrl(data.publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload image");
      console.error("Error uploading image:", err);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !imageUrl) return;

    setPosting(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("posts")
        .insert([
          {
            user_id: userId,
            content: content.trim(),
            image_url: imageUrl,
          },
        ]);

      if (error) throw error;

      // Reset form
      setContent("");
      setImageUrl(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      if (onPostCreated) onPostCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create post");
      console.error("Error creating post:", err);
    } finally {
      setPosting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-4 mb-6 w-full">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="What's on your mind?"
        className="w-full p-2 border rounded-lg mb-4 min-h-[100px] resize-none focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
        disabled={posting}
      />
      
      {imageUrl && (
        <div className="relative w-full h-48 mb-4">
          <Image
            src={imageUrl}
            alt="Post preview"
            fill
            className="object-contain rounded-lg"
          />
          <button
            type="button"
            onClick={() => setImageUrl(null)}
            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-[#d3a45f] transition-colors"
            disabled={posting}
          >
            ×
          </button>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
            id="image-upload"
            disabled={posting || uploading}
          />
          <label
            htmlFor="image-upload"
            className={`cursor-pointer bg-gray-100 hover:bg-[#d3a45f] hover:text-white text-gray-700 px-4 py-2 rounded-full flex items-center gap-2 transition-colors ${
              (posting || uploading) ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                clipRule="evenodd"
              />
            </svg>
            {uploading ? "Uploading..." : "Add Photo"}
          </label>
        </div>
        <button
          type="submit"
          disabled={(!content.trim() && !imageUrl) || posting || uploading}
          className="bg-[#C41E3A] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#d3a45f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {posting ? "Posting..." : "Post"}
        </button>
      </div>
      {error && (
        <div className="text-red-500 mt-2 text-sm">{error}</div>
      )}
    </form>
  );
} 