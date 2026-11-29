import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import NavBar from "@/components/nav-bar";
import { getEvents } from "./components/getEvents";
import EventDisplayer from "./components/event-displayer";


export default async function ProtectedPage() {
  const supabase = await createClient();
  const events = await getEvents(supabase);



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
        <EventDisplayer initialEvents={events}/>
    </div>
  );
}