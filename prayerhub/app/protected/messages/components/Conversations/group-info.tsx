'use client'
import { useEffect, useState } from "react";
import {Group, Profile} from "@/app/types"
import { supabase } from "@/utils/supabase/client";
import Avatar from "@/components/avatar";

interface GroupInfoProps {
    group: Group;
}

export default function GroupInfo({ group }: GroupInfoProps) {
    const [groupMembers, setGroupMembers] = useState<Profile[]>([]);
    const [groupName, setGroupName] = useState(group.group_name);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);

    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteLoading, setInviteLoading] = useState(false);
    const [inviteError, setInviteError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGroupMembers = async () => {
            const { data, error } = await supabase
                .from("group_members")
                .select("member_id, profiles(*)")
                .eq("group_id", group.group_id);

            if (error) {
                console.error("Error fetching group members:", error);
            } else {
                const profiles = (data ?? []).map((row: any) => row.profiles).filter((profile: Profile | null) => profile !== null);
                setGroupMembers(profiles);
            }
        };

        fetchGroupMembers();
    }, [group.group_id]);

    const handleGroupNameSave = async () => {
        setSaving(true);
        const { error } = await supabase
            .from("groups")
            .update({ group_name: groupName })
            .eq("group_id", group.group_id);
        setSaving(false);
        setEditing(false);
        if (error) {
            alert("Failed to update group name.");
        }
    };

    const handleInvite = async () => {
        console.log("Inviting")
        setInviteError(null);
        setInviteLoading(true);
        // Find profile by email
        const { data: profiles, error: profileError } = await supabase
            .from("profiles")
            .select("*")
            .eq("email", inviteEmail)
            .single();

        if (profileError || !profiles) {
            setInviteError("User not found.");
            setInviteLoading(false);
            return;
        }

        console.log("Found profile:", profiles);

        // Add to group_members
        const { error: memberError } = await supabase
            .from("group_members")
            .insert([
                {
                    group_id: group.group_id,
                    member_id: profiles.id,
                },
            ]);

        if (memberError) {
            setInviteError("Could not add user to group.");
            setInviteLoading(false);
            return;
        }

        // Update members list
        setGroupMembers(prev => [...prev, profiles]);
        setInviteEmail("");
        setInviteLoading(false);
    };

    return (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg z-10 flex flex-col max-h-80">
            {/* Editable group name */}
            <div className="sticky top-0 bg-white-100 border-b px-4 py-3 flex items-center z-10 round-2xl">
                {editing ? (
                    <>
                        <input
                            className="flex-1 border rounded px-2 py-1 text-sm"
                            value={groupName}
                            onChange={e => setGroupName(e.target.value)}
                            disabled={saving}
                        />
                        <button
                            className="ml-2 text-xs px-2 py-1 bg-[var(--primary)] text-white rounded"
                            onClick={handleGroupNameSave}
                            disabled={saving}
                        >
                            Save
                        </button>
                        <button
                            className="ml-1 text-xs px-2 py-1 bg-gray-200 rounded"
                            onClick={() => { setEditing(false); setGroupName(group.group_name); }}
                            disabled={saving}
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <span className="font-semibold text-base flex-1 truncate">{groupName}</span>
                        <button
                            className="ml-2 text-xs text-[var(--primary)] underline"
                            onClick={() => setEditing(true)}
                        >
                            Edit
                        </button>
                    </>
                )}
            </div>
            {/* Scrollable members list */}
            <div className="overflow-y-auto px-4 py-2 flex-1">
                <ul className="space-y-2">
                    {groupMembers.map(member => (
                        <li key={member.id} className="flex items-center gap-2">
                            <Avatar url={member.avatar_url} size="sm" />
                            <span className="text-sm">{member.first_name} {member.last_name}</span>
                        </li>
                    ))}
                </ul>
            </div>
            {/* Invite member input */}
            <div className="sticky bottom-0 bg-white border-t rounded-b-xl px-4 py-3 flex items-center gap-2 z-10">
                <input
                    type="email"
                    className="flex-1 bg-gray-100 rounded px-2 py-1 text-sm"
                    placeholder="Add member by email"
                    value={inviteEmail}
                    onChange={e => setInviteEmail(e.target.value)}
                    disabled={inviteLoading}
                />
                <button
                    onClick={handleInvite}
                    className="flex-2 p-2 rounded-full hover:bg-gray-200 transition"
                    aria-label="Conversation info"
                >
                    <Avatar size='xs' url="https://cdn-icons-png.freepik.com/512/10980/10980799.png"/>
                </button>
            </div>
            {inviteError && (
                <div className="px-4 pb-2 text-xs text-red-500">{inviteError}</div>
            )}
        </div>
    );
}