'use client';

import { useState, useEffect } from "react";
import GroupsCard from "./components/Conversations/groups-card";
import MessagesCard from "./components/Messages/messages-card";
import { Message } from "@/app/types";
import { Group } from "@/app/types";
import { Profile } from "@/app/types";
import { supabase } from "@/utils/supabase/client";

interface ClientWrapperProps {
    user: Profile;
    groups: Group[];
}

export default function ClientWrapper({ user, groups }: ClientWrapperProps) {
    const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
    const [messages, setMessages] = useState<Message[] | null>(null);

    
    useEffect(() => {
    if (selectedGroup) {
        // console.log("Selected Group:", selectedGroup);
        const fetchMessages = async () => {

        const { data, error } = await supabase
            .from("messages")
            .select("*")
            .eq("group_id", selectedGroup.group_id)
        if (error) {
            console.error("Error fetching messages:", error);
        } else {
            // console.log("Fetched Messages:", data);
            setMessages(data || []);
        }
        };
        fetchMessages();
        
    }
    }, [selectedGroup]); 

    return (
        <div className="flex flex-row items-start justify-center min-h-screen bg-gray-100 gap-4 py-8 px-16">
            <div className="flex-1 basis-1/3 max-w-md">
                <GroupsCard
                    selectedGroup={selectedGroup}
                    setSelectedGroup={setSelectedGroup}
                    groups={groups}
                    user={user}
                />
            </div>
            <div className="flex-1 basis-2/3 max-w-4xl">
                <MessagesCard
                    serverMessages={messages || []}
                    user={user}
                    selectedGroup={selectedGroup}
                />
            </div>
        </div>
    );
}
