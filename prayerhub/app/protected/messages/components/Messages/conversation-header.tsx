import { useState } from "react";
import Avatar from "@/components/avatar";
import { Group } from "@/app/types";
import GroupInfo from "../Conversations/group-info";

interface ConversationHeaderProps {
    group: Group;
}


export default function ConversationHeader({group}: ConversationHeaderProps) {
    const [open, setOpen] = useState(false);

    return (
        <div className="flex items-center justify-between px-6 py-4 bg-gray-50 rounded-2xl">
            <div className="flex items-center gap-3">
                <Avatar size="lg" url={group.avatar_url} />
                <span className="font-semibold text-lg">{group.group_name}</span>
            </div>
            <div className="relative">
                <button
                    onClick={() => setOpen((v) => !v)}
                    className="p-2 rounded-full hover:bg-gray-200 transition"
                    aria-label="Conversation info"
                >
                    <Avatar size='lg' url="https://theleaf.org/wp-content/uploads/2025/01/red-info-icon-1.png"/>
                </button>
                {open && (
                    <GroupInfo group={group} />
                )}
            </div>
        </div>
    );
}