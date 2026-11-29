import NavBar from "@/components/nav-bar";
import TestimonyForm from "@/components/TestimonyForm";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function TestimonyPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  return (
    <div>
      <NavBar />
      <main className="p-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Testimony Submission Form</h1>
        <TestimonyForm />
      </main>
    </div>
  );
}
