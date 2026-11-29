import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import NavBar from "@/components/nav-bar";
import FullCalendar from "@/components/full-calendar";
import { FixedNewSermonButton } from "@/components/fixed-sermon-button"; // client component

export default async function ProtectedPage() {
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
      <FixedNewSermonButton topOffset={80} rightOffset={20} color="#C41E3A" />
      
      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 pt-20 px-10">
        <h1 className="text-3xl font-bold mb-6">Calendar</h1>
        <div className="w-full max-w-7xl">
          <FullCalendar />
        </div>
      </main>
    </div>
  );
}
