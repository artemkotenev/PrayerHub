import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import NavBar from "@/components/nav-bar";
import EventCreationForm  from "./components/event-creation-form";


export default async function ProtectedPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user?.id)
    .single();

  if (!user) {
    return redirect("/sign-in");
  }

  return (
    <div>
        <NavBar />
        <div className="flex flex-row items-start justify-center min-h-screen bg-gray-100 gap-4 py-8 px-16">
          <div className="flex-1  bg-white rounded-lg w-[90%] shadow-lg p-6 flex flex-col gap-4">
            <EventCreationForm/>
          </div>
        </div>
    </div>
  );
}