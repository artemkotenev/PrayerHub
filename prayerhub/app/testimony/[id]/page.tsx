// app/testimony/[id]/page.tsx
'use client'
import NavBar from "@/components/nav-bar";
import MarkdownViewer from "@/components/MarkdownViewer";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { notFound } from "next/navigation";
import { useSearchParams } from "next/navigation";

export default async function TestimonyDetail() {
  const params = useSearchParams();
  const id = params.get("id");

  const supabase = createClient();
  const { data: testimony } = await supabase
    .from("testimonies")
    .select(`
      title,
      body,
      created_at,
      profiles:user_id(first_name, last_name),
      image_url
    `)
    .eq("id", id)
    .eq("status", "approved")
    .single();

  if (!testimony) {
    return notFound();
  }

  return (
    <>
      <NavBar />
      <main className="p-6 max-w-2xl mx-auto space-y-6">
        {testimony.image_url && (
          <img
            src={testimony.image_url}
            alt={testimony.title}
            className="w-full max-h-96 object-cover rounded mb-6"
          />
        )}
        <h1 className="text-3xl font-bold">{testimony.title}</h1>
        <div className="prose max-w-none">
          <MarkdownViewer content={testimony.body} />
        </div>
        <p className="text-sm text-gray-500">
          — {testimony.profiles[0]?.first_name} {testimony.profiles[0]?.last_name},{" "}
          {new Date(testimony.created_at).toLocaleDateString()}
        </p>
        <Link href="/protected/home" className="text-red-600 hover:underline">
          ← Back to Home
        </Link>
      </main>
    </>
  );
}
