"use client";

import { useState, useMemo } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

export default function TestimonyForm() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree) return alert("You must agree to have your testimony reviewed.");
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return router.push("/sign-in");
    }

    let image_url: string | null = null;
    if (file) {
      const ext = file.name.split(".").pop();
      const filename = `${user.id}_${Date.now()}.${ext}`;
      const { data: uploadData, error: uploadErr } = await supabase
        .storage
        .from("testimonies")
        .upload(filename, file);
      if (uploadErr) {
        setLoading(false);
        return alert("Upload failed: " + uploadErr.message);
      }
      const { data } = supabase
        .storage
        .from("testimonies")
        .getPublicUrl(uploadData.path);
      image_url = data.publicUrl;
    }

    const { error } = await supabase
      .from("testimonies")
      .insert([{ user_id: user.id, title, body, image_url, status: "pending" }]);

    setLoading(false);
    if (error) {
      alert(error.message);
    } else {
      router.push("/protected/home");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <div className="bg-gray-100 border border-gray-200 rounded-3xl shadow p-8 space-y-6">

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Title of Testimony
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter a short, descriptive title"
            required
            className="mt-1 block w-full border border-0 rounded-full px-3 py-2 
                       placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary 
                       focus:border-transparent transition"
          />
        </div>
        <div>
          <label htmlFor="body" className="block text-sm font-medium text-gray-700">
            Testimony
          </label>
          <textarea
            id="body"
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="Write your testimony here…"
            required
            rows={6}
            className="mt-1 block w-full border border-0 rounded-xl px-3 py-2 
                       placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary 
                       focus:border-transparent transition"
          />
        </div>
        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-700">
            Image (optional)
          </label>
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={e => setFile(e.target.files?.[0] ?? null)}
            className="mt-1 block w-full text-sm text-gray-600"
          />
        </div>
        <div className="flex items-center">
          <input
            id="agree"
            type="checkbox"
            checked={agree}
            onChange={e => setAgree(e.target.checked)}
            className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
          />
          <label htmlFor="agree" className="ml-2 block text-sm text-gray-700">
            I agree to have my testimony reviewed and shared.
          </label>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex justify-center py-3 px-6 bg-[#c81c3c] text-white 
                     font-semibold rounded-full hover:bg-[#d8a45c] focus:outline-none 
                     focus:ring-2 focus:ring-[#d8a45c] transition"
        >
          {loading ? "Submitting…" : "SUBMIT"}
        </button>
      </div>
    </form>
  );
}
