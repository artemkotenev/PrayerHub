"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Avatar from "@/components/avatar";
import AvatarUpload from "@/components/avatar-upload";
import BackgroundUpload from "@/components/background-upload";
import PostCreationForm from "@/components/post-creation-form";
import PostCard from "@/components/post-card";
import Image from "next/image";
import { createClient } from "@/utils/supabase/client";

// what a post looks like in our database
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

export default function ProfilePageClient({ userId, firstName, lastName, avatarUrl, userEmail, backgroundUrl }: { userId: string, firstName?: string, lastName?: string, avatarUrl?: string, userEmail: string, backgroundUrl?: string }) {
  // state for profile images and dropdowns
  const [currentAvatar, setCurrentAvatar] = useState(avatarUrl || "https://www.colorhexa.com/c41e3a.png");
  const [currentBackground, setCurrentBackground] = useState(backgroundUrl || "/banner.jpg");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [bgDropdownOpen, setBgDropdownOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // refs for handling clicks outside dropdowns
  const avatarRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bgDropdownRef = useRef<HTMLDivElement>(null);

  // fetch user's posts
  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("posts")
        .select(`
          *,
          profiles (
            first_name,
            last_name,
            avatar_url
          )
        `)
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      if (data) {
        setPosts(data as Post[]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch posts');
      console.error('Error fetching posts:', err);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  // load posts when component mounts
  useEffect(() => {
    fetchPosts();
    return () => {
      setPosts([]); // cleanup posts on unmount
    };
  }, [fetchPosts]);

  // handle clicks outside dropdowns to close them
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        avatarRef.current &&
        !avatarRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
      if (
        bgDropdownOpen &&
        bgDropdownRef.current &&
        !bgDropdownRef.current.contains(event.target as Node) &&
        bgRef.current &&
        !bgRef.current.contains(event.target as Node)
      ) {
        setBgDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen, bgDropdownOpen]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden mt-8">
        {/* profile banner section */}
        <div className="relative h-48 w-full bg-gray-300">
          <div ref={bgRef} className="w-full h-full cursor-pointer" onClick={() => setBgDropdownOpen((open) => !open)}>
            <Image
              src={currentBackground}
              alt="Profile Banner"
              layout="fill"
              objectFit="cover"
              className="w-full h-full object-cover"
            />
          </div>
          {/* background upload dropdown */}
          {bgDropdownOpen && (
            <div
              ref={bgDropdownRef}
              className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2 bg-white border rounded shadow-lg p-4 z-20 min-w-[220px] flex flex-col items-center"
            >
              <BackgroundUpload userId={userId} onUpload={(url) => { setCurrentBackground(url); setBgDropdownOpen(false); }} />
            </div>
          )}
          {/* profile picture section */}
          <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-72px] z-10">
            <div ref={avatarRef} className="cursor-pointer" onClick={() => setDropdownOpen((open) => !open)}>
              <Avatar size="xl" url={currentAvatar} />
            </div>
            {/* avatar upload dropdown */}
            {dropdownOpen && (
              <div
                ref={dropdownRef}
                className="absolute left-1/2 transform -translate-x-1/2 mt-4 bg-white border rounded shadow-lg p-4 z-20 min-w-[200px] flex flex-col items-center"
              >
                <AvatarUpload userId={userId} onUpload={(url) => { setCurrentAvatar(url); setDropdownOpen(false); }} />
              </div>
            )}
          </div>
        </div>

        {/* profile content section */}
        <div className="pt-20 pb-6 px-6 flex flex-col items-center">
          <h1 className="text-4xl font-bold mb-6">{firstName || 'User'} {lastName || ''}</h1>

          {/* post creation form */}
          <PostCreationForm userId={userId} onPostCreated={fetchPosts} />

          {/* posts feed */}
          <h2 className="text-2xl font-bold mb-4 self-start">Posts</h2>
          <div className="space-y-6 w-full">
            {isLoading ? (
              <div className="text-center py-4">Loading posts...</div>
            ) : error ? (
              <div className="text-red-500 text-center py-4">{error}</div>
            ) : posts.length === 0 ? (
              <div className="text-center py-4 text-gray-500">No posts yet</div>
            ) : (
              posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 