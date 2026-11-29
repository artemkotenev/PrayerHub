'use client'

import { useState, useRef, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { Message } from "@/app/types"
import { Profile, Group } from "@/app/types";
import MessageBubble from "./message-bubble";
import RealTimeMessages from "./real-time-messages-list";
import { supabase } from "@/utils/supabase/client"; // Import the shared supabase client
import ConversationHeader from "./conversation-header"

interface MessagesCardProps {
    user: Profile;
    serverMessages: Message[];
    selectedGroup: Group | null;
}

export default function MessagesCard({ serverMessages, user, selectedGroup }: MessagesCardProps) {
    const hasSelectedGroup = (selectedGroup != null);
    const [newMessage, setNewMessage] = useState("");

    const [file, setFile] = useState<File | null>(null);
    const [fileError, setFileError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSendMessage = async () => {
        if (newMessage.trim() === "" && !file) {
            return; // Prevent sending empty messages
        }

        let file_url = null;

        if (file && selectedGroup) {
            const fileExt = file.name.split('.').pop();
            const filePath = `${selectedGroup.group_id}/${Date.now()}_${file.name}`;
            const { data: uploadData, error: uploadError } = await supabase.storage
                .from("messagefiles")
                .upload(filePath, file);

            if (uploadError) {
                setFileError("File name is likely invalid. Please remove special characters or spaces and try again.");
                return;
            }

            // Get public URL
            const { data: publicUrlData } = supabase
                .storage
                .from("messagefiles")
                .getPublicUrl(filePath);
            file_url = publicUrlData.publicUrl;
        }

        const userId = user.id;
        const user_name = user.first_name;
        const content = newMessage;

        const { data, error } = await supabase
            .from("messages")
            .insert([
                {
                    sender_name: user_name,
                    sender_id: userId,
                    group_id: selectedGroup?.group_id,
                    content: content,
                    file_url: file_url,
                },
            ]);

        if (error) {
            console.error("Error sending message:", error);
            return;
        } else {
            // console.log("Message sent successfully:", data);
            setNewMessage(""); // Clear the input after sending
            if (fileInputRef.current) {
                fileInputRef.current.value = ""; // Clear the file input
            }
        }
    };

    return (
        <div className="flex flex-col h-full max-h-[600px] bg-white shadow-lg rounded-2xl">
            {hasSelectedGroup && selectedGroup ? (
                <>
                    <ConversationHeader group={selectedGroup} />
                    <RealTimeMessages serverMessages={serverMessages} user={user} />
                    {fileError && (
                        <div className="mb-2 w-auto px-4 py-2 rounded-xl bg-red-100 text-red-700 font-medium flex items-center justify-between mx-auto">
                            <span>{fileError}</span>
                            <button
                                className="ml-4 text-red-700 hover:text-red-900 font-bold"
                                onClick={() => setFileError(null)}
                                aria-label="Dismiss error"
                            >
                                ×
                            </button>
                        </div>
                    )}
                    <div className="p-4 bg-gray-100 rounded-2xl">
                        <div className="flex items-center space-x-2">
                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Type your message..."
                                className="flex-1 p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                            />
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                onChange={handleFileChange}
                            />
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="p-2 rounded-xl bg-gray-200 hover:bg-[var(--accent)]"
                                title="Attach file"
                            >
                                <img
                                    src="https://cdn.pixabay.com/photo/2017/04/06/23/34/attachment-2209646_640.png"
                                    alt="Attach file"
                                    className="w-5 h-5"
                                />
                            </button>
                            <button
                                onClick={handleSendMessage}
                                className="px-4 py-2 bg-[var(--primary)] text-white rounded-xl hover:bg-[var(--accent)]"
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex items-center justify-center h-full">
                    <h2 className="text-gray-500">Select a group to view messages</h2>
                </div>
            )}
        </div>
    );
}