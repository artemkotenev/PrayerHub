import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import NavBar from "@/components/nav-bar";
import ProfilePageClient from "./ProfilePageClient";

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name, last_name, avatar_url, background_url")
    .eq("id", user.id)
    .single();

  return (
    <>
      <NavBar />
      <ProfilePageClient
        userId={user.id || ""}
        firstName={profile?.first_name}
        lastName={profile?.last_name}
        avatarUrl={profile?.avatar_url}
        userEmail={user.email || ""}
        backgroundUrl={profile?.background_url}
      />
    </>
  );
}
