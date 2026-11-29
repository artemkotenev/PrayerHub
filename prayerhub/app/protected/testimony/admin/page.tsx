// app/protected/testimony/admin/page.tsx
import NavBar from "@/components/nav-bar";
import ApproveButton from "@/components/ApproveButton";
import RejectButton from "@/components/RejectButton";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminTestimonyPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return redirect("/sign-in");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (profile?.role !== "admin") return redirect("/protected/home");

  // ← JOIN in the submitter's name
  const { data: pending, error } = await supabase
    .from("testimonies")
    .select(`
      id,
      title,
      body,
      created_at,
      profiles:user_id(first_name),
      image_url
    `)
    .eq("status", "pending")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div>
        <NavBar />
        <main className="p-6">
          <p className="text-red-600">
            Error loading testimonies: {error.message}
          </p>
        </main>
      </div>
    );
  }

  return (
    <div>
      <NavBar />
      <main className="p-6 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Pending Testimonies</h1>
        {pending?.length === 0 ? (
          <p>No pending testimonies.</p>
        ) : (
          <div className="space-y-6">
            {pending.map((t) => (
              <div
                key={t.id}
                className="
                  border border-gray-300
                  rounded-xl
                  overflow-hidden
                  bg-white
                  shadow-sm
                "
              >
                {t.image_url && (
                  <img
                    src={t.image_url}
                    alt={t.title}
                    className="w-full max-h-60 object-cover"
                  />
                )}
                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold">{t.title}</h3>
                  <p className="text-gray-700">{t.body}</p>
                  <p className="text-sm text-gray-500">
                    — {(Array.isArray((t.profiles as any)) ? (t.profiles as any)[0]?.first_name : (t.profiles as any)?.first_name) ?? "Unknown"} {new Date(t.created_at).toLocaleDateString()}
                  </p>
                  <div className="flex space-x-4">
                    <ApproveButton testimonyId={t.id} />
                    <RejectButton testimonyId={t.id} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
