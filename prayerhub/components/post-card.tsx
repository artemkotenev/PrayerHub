"use client";

import Image from "next/image";
import { createClient } from "@/utils/supabase/client";
import { useEffect, useState } from "react";
import Avatar from "./avatar";

// this is what a post looks like in our database
interface Post {
  id: string;
  content: string;
  image_url: string | null;
  created_at: string;
  user_id: string;
  profiles: {
    first_name: string;
    last_name: string;
    avatar_url: string | null;
  };
}

export default function PostCard({ post }: { post: Post }) {
  // keep track of likes and loading states
  const [likes, setLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLiking, setIsLiking] = useState(false);

  // fetch likes when the post loads
  useEffect(() => {
    const fetchLikes = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        
        if (user) {
          // get total number of likes
          const { count, error: countError } = await supabase
            .from("post_likes")
            .select("*", { count: "exact" })
            .eq("post_id", post.id);
          
          if (countError) throw countError;
          
          // check if current user has liked this post
          const { data: userLike, error: likeError } = await supabase
            .from("post_likes")
            .select("*")
            .eq("post_id", post.id)
            .eq("user_id", user.id)
            .single();

          if (likeError && likeError.code !== 'PGRST116') throw likeError;

          setLikes(count || 0);
          setHasLiked(!!userLike);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch likes');
        console.error('Error fetching likes:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLikes();
  }, [post.id]);

  // handle like/unlike action
  const handleLike = async () => {
    if (isLiking) return;
    setIsLiking(true);
    setError(null);
    
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setError('You must be logged in to like posts');
        return;
      }

      if (hasLiked) {
        // remove like
        const { error: unlikeError } = await supabase
          .from("post_likes")
          .delete()
          .eq("post_id", post.id)
          .eq("user_id", user.id);
          
        if (unlikeError) throw unlikeError;
        setLikes(prev => prev - 1);
      } else {
        // add like
        const { error: likeError } = await supabase
          .from("post_likes")
          .insert([{ post_id: post.id, user_id: user.id }]);
          
        if (likeError) throw likeError;
        setLikes(prev => prev + 1);
      }
      setHasLiked(!hasLiked);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update like');
      console.error('Error updating like:', err);
    } finally {
      setIsLiking(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      {/* post header with user info */}
      <div className="flex items-center gap-3 mb-4">
        <Avatar url={post.profiles?.avatar_url || undefined} size="sm" />
        <div>
          <p className="font-semibold">{post.profiles?.first_name ?? ""} {post.profiles?.last_name ?? ""}</p>
          <p className="text-sm text-gray-500">
            {new Date(post.created_at).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* post content */}
      {post.content && (
        <p className="mb-4">{post.content}</p>
      )}

      {/* post image if any */}
      {post.image_url && (
        <div className="relative w-full h-96 mb-4">
          <Image
            src={post.image_url}
            alt="Post image"
            fill
            className="object-contain rounded-lg"
          />
        </div>
      )}

      {/* like button and error message */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleLike}
          disabled={isLiking}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
            hasLiked ? "text-[#C41E3A] bg-[#C41E3A]/10" : "text-gray-500 bg-gray-100"
          } ${isLiking ? "opacity-50 cursor-not-allowed" : "hover:bg-[#d3a45f] hover:text-white"}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill={hasLiked ? "currentColor" : "none"}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <span className="ml-2">
            {isLoading ? "..." : likes}
          </span>
        </button>
        {error && (
          <span className="text-red-500 text-sm">{error}</span>
        )}
      </div>
    </div>
  );
} 