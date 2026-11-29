'use client'

import { useState, useEffect, useRef } from "react";
import type { Profile, Message } from "@/app/types";
import MessageBubble from "./message-bubble";
import { supabase } from "@/utils/supabase/client";

interface RealTimeMessagesProps {
    user: Profile;
    serverMessages: Message[];
}

export default function RealTimeMessages({ serverMessages, user }: RealTimeMessagesProps) {
    const [messages, setMessages] = useState(serverMessages);
    console.log("User Role:", user.role);
    // console.log("Server Messages:", serverMessages);
    const groupId = serverMessages[0]?.group_id;
    const messagesContainerRef = useRef<HTMLDivElement | null>(null);
    

    // Update messages when serverMessages prop changes
    useEffect(() => {
        setMessages(serverMessages);
    }, [serverMessages]);

    // Subscribe to Supabase real-time updates
    useEffect(() => {
        if (!groupId) return;

        const channel = supabase
            .channel('messages')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'messages',
                    filter: `group_id=eq.${groupId}`,
                },
                (payload) => {
                    setMessages((prevMessages) => [...prevMessages, payload.new as Message]);
                }
            )
            .on(
                'postgres_changes',
                {
                    event: 'DELETE',
                    schema: 'public',
                    table: 'messages',
                    filter: `group_id=eq.${groupId}`,
                },
                (payload) => {
                    setMessages((prevMessages) =>
                        prevMessages.filter((msg) => msg.id !== payload.old.id)
                    );
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [groupId]);


    // Scroll to bottom when messages update
    useEffect(() => {
        if (messagesContainerRef.current) {
            messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
        }
    }, [messages]);

    return (
        <div ref={messagesContainerRef} className="flex-1 overflow-y-scroll p-4 space-y-4">
            {messages.length > 0 ? (
                messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.sender_id === user.id ? "justify-end" : "justify-start"}`}
                    >
                        <MessageBubble
                            messageId={message.id}
                            isAdmin={user.role === "admin"}
                            content={message.content}
                            isSent={message.sender_id === user.id}
                            senderId={message.sender_id}
                            createdAt={message.created_at}
                            senderName={message.sender_name}
                            file_url={message.file_url}
                        />
                    </div>
                ))
            ) : (
                <p className="text-center text-gray-500">No messages yet.</p>
            )}
        </div>
    );
}
