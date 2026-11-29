'use client'
import { Input } from "@/components/ui/input";
import GroupCard from "./group";
import { Group, Profile } from "@/app/types";
import Avatar from "@/components/avatar";
import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabase/client";

interface ConversationCardProps {
    setSelectedGroup: (group: Group) => void;
    groups: Group[];
    selectedGroup: Group | null;
    user: Profile;
}

export default function GroupsCard({ setSelectedGroup, groups, selectedGroup, user}: ConversationCardProps) {
    
    
    
    async function createNewGroup() {
        const { data, error } = await supabase
            .from("groups")
            .insert([
                {
                    group_name: "New Group",
                    avatar_url: "https://www.colorhexa.com/c41e3a.png",
                    creator_id: user.id,
                },
            ])
            .select();
        if (error) {
            console.error("Error creating new group:", error);
        } else {
            console.log("New group created:", data);
            const newGroup = data[0] as Group;
            groups.push(newGroup);
            setSelectedGroup(newGroup);

        }
    }

    return (
        <div className="flex-1 max-w-sm max-h-[600px] bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Conversations</h2>
                <button
                    onClick={() => {createNewGroup()}}
                    className="flex-2 p-2 rounded-full hover:bg-gray-200 transition"
                    aria-label="Conversation info"
                >
                    <Avatar size='sm' url="https://cdn-icons-png.freepik.com/512/10980/10980799.png"/>
                </button>
            </div>
            
            <div className="flex flex-col gap-2 overflow-y-auto max-h-[500px]">
                {groups.length > 0 ? (
                    groups.map((group) => (
                        <GroupCard
                            key={group.group_id}
                            group={group}
                            onClick={() => setSelectedGroup(group)}
                            isActive={selectedGroup ? selectedGroup.group_id === group.group_id : false}
                        />
                    ))
                ) : (
                    <p>No results found.</p>
                )}
            </div>
        </div>
    );
}