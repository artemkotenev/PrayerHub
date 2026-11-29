import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import NavBar from "@/components/nav-bar";
import Link from "next/link";
import MarkdownViewer from "@/components/MarkdownViewer";

export default async function ProtectedPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return redirect("/sign-in");

  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name")
    .eq("id", user.id)
    .single();

  const { data: testimonies } = await supabase
    .from("testimonies")
    .select(`
      id,
      title,
      body,
      created_at,
      profiles:user_id(first_name, last_name),
      image_url
    `)
    .eq("status", "approved")
    .order("created_at", { ascending: false });
  
    console.log("Testimonies:", testimonies);

  return (
    <div>
      <NavBar/>

      <div className="p-6 bg-gray-100">
        <h1 className="text-2xl font-bold">
          Welcome, {profile?.first_name}
        </h1>

        {/* …other home content… */}

        <section className="mt-8 max-w-4xl mx-auto">
          <h2 className="text-xl font-semibold mb-4">
            Recent Testimonies
          </h2>
          <div className="space-y-6">
            {testimonies?.map((t) => (
              <div
                key={t.id}
                className="
                  rounded-xl 
                  p-6 
                  bg-white
                  shadow-lg
                  transition-shadow duration-200
                  max-h-[400px]
                  overflow-y-auto
                "
              >
                {t.image_url && (
                  <img
                    src={t.image_url}
                    alt={t.title}
                    className="w-full max-h-60 object-cover mb-4 rounded"
                  />
                )}

                <h3 className="text-lg font-semibold mb-2">
                  Testimony: {t.title}
                </h3>

                <div className="prose max-w-none">
                  <MarkdownViewer
                    content={
                      t.body
                    }
                  />
                </div>

                <p className="mt-3 text-sm text-gray-500">
                  — {t.profiles?.[0]?.first_name} on{" "}
                  {new Date(t.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
