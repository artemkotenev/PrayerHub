
import { cn } from '@/lib/utils';
import { supabase } from '@/utils/supabase/client';

interface MessageBubbleProps {
    messageId: string;
    isAdmin: boolean;
    content: string;
    isSent: boolean;
    senderId: string;
    createdAt: string;
    senderName: string;
    file_url: string;
  }
  
export default function MessageBubble({ messageId, isAdmin, content, isSent, senderId, createdAt, senderName, file_url}: MessageBubbleProps) {
    async function handleRemoveMessage() {
        // Handle message removal logic here
        console.log("Removing message with ID:", messageId);
        const { data, error } = await supabase
            .from("messages")
            .delete()
            .eq("id", messageId);
        if (error) {
            console.error("Error removing message:", error);
        }
        if (data) {
            console.log("Message removed:", data);
        }
    }

    return (
        <div className={`flex mt-3 ${isSent ? 'justify-end' : 'justify-start'}`}>
            <div
                className={cn('max-w-[75%] w-fit flex flex-col gap-1', {
                    'items-end': isSent,
                })}
            >
                {!isSent && (
                    <div
                        className={cn('flex items-center gap-2 text-xs px-3', {
                            'justify-end flex-row-reverse': isSent,
                        })}
                    >
                        <span className="font-medium text-foreground/70">
                        {senderName}</span>
                    </div>
                )}
                <div
                    className={cn(
                        'py-2 px-4 rounded-2xl text-sm w-fit',
                        isSent
                            ? 'bg-[var(--primary)] text-white rounded-tr-none'
                            : 'bg-gray-200 text-black rounded-tl-none'
                    )}
                >
                    {content}
                    {file_url && (
                        <>
                            {file_url.match(/\.(jpg|jpeg|png|gif|webp|bmp)$/i) ? (
                                <img
                                    src={file_url}
                                    alt="attachment"
                                    className="mt-2 max-w-3xs rounded"
                                />
                            ) : (
                                <a
                                    href={file_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block mt-2 text-blue-500 underline"
                                >
                                    {file_url.split('/').pop()}
                                </a>
                            )}
                        </>
                    )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-foreground/50 text-left">
                        {new Date(createdAt).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true,
                        })}
                    </span>
                    {isAdmin && (
                        <button
                            className="ml-2 text-xs text-[var(--primary)] hover:text-white hover:bg-[var(--primary)] rounded-full px-2 py-1 transition"
                            title="Remove message"
                            onClick={handleRemoveMessage}
                        >
                            Remove
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
