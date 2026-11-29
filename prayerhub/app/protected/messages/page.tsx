import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import NavBar from "@/components/nav-bar";
import ClientWrapper from "./ClientWrapper";
import { Profile, Group } from "@/app/types"; // Import Group type

export default async function ProtectedPage() {
  
    const supabase = await createClient();

    const user = await supabase.auth.getUser();

    if (!user) {
        redirect("/sign-in"); // Redirect if no user is logged in
    }

    // Fetch user profile information

    const { data : userData, error: userProfileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user?.data.user?.id)
        .single();
    if (userProfileError) {
        console.error("Error fetching user profile:", userProfileError);
    } else {
        // console.log("User Profile:", userData);
    }
    const userProfile = userData as Profile;
    console.log("User ID:", userProfile.id);

    // Fetch distinct group_ids the user is a part of

    const { data: groupIdsData, error: groupsError } = await supabase
        .from("group_members")
        .select("group_id, groups(group_name)")
        .eq("member_id", user?.data.user?.id)
    if (groupsError) {
        console.error("Error fetching groups:", groupsError);
    } else {
        // console.log("GroupIds:", groupIdsData);
    }
    const groupIds = groupIdsData?.map((group) => group.group_id);
    console.log("Group IDs:", groupIds);
    

    // Fetch group information for each group_id

    let groups: Group[] = [];

    if (groupIds && groupIds.length > 0) {
        const { data: groupsData, error: groupsError } = await supabase
          .from("groups")
          .select("group_id, group_name, avatar_url")
          .filter("group_id", "in", `(${groupIds.join(",")})`);
      
        if (groupsError) {
          console.error("Error fetching group names:", groupsError);
        } else {
          console.log("Groups:", groupsData);
          groups = groupsData?.map((group) => ({
                group_id: group.group_id,
                group_name: group.group_name,
                avatar_url: group.avatar_url,
            })) as Group[];
        }
      
        
    }
    return (
        <div>
            <NavBar/>
            <ClientWrapper groups={groups || []} user={userProfile} />
        </div>
    );
}