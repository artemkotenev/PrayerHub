"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import { signOutAction } from "@/app/actions";
import Avatar from "./avatar";
import { createClient } from "@/utils/supabase/client";
import { Profile } from "@/app/types";

const Links = [
  { href: "/protected/home", label: "Home" },
  { href: "/protected/events", label: "Events" },
  { href: "/testimony", label: "Testimony" },
  { href: "/protected/calendar", label: "Calendar" },
  { href: "/protected/messages", label: "Messages" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [user, setUser] = useState<Profile | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [initials, setInitials] = useState<string>("");
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: authData } = await supabase.auth.getUser();
      if (authData.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", authData.user.id)
          .single();
        if (profile) {
          setUser(profile);
          setRole(profile.role);
          // Set initials based on profile data
          if (profile.first_name && profile.last_name) {
            setInitials((profile.first_name[0] + profile.last_name[0]).toUpperCase());
          } else if (authData.user.email) {
            setInitials(authData.user.email[0].toUpperCase());
          }
        }
      }
    };
    fetchProfile();
  }, [supabase]);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const avatar_url = user?.avatar_url ?? undefined;
  
  return (
    <nav
      className="flex items-center justify-between px-6 py-4 bg-white shadow-md"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <div className="flex items-center">
        <Image
          src="/logo.png"
          alt="Logo"
          width={100}
          height={50}
          className="mr-2"
        />
      </div>

      <div className="flex items-center space-x-6">
        {Links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm font-medium px-4 py-2 rounded-full ${
              link.href === pathname
                ? "bg-[var(--primary)] text-white pointer-events-none"
                : "hover:text-primary hover:bg-gray-300"
            }`}
          >
            {link.label}
          </Link>
        ))}

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={toggleDropdown}
            className="w-10 h-10 rounded-full overflow-hidden hover:ring-2 hover:ring-[#d3a45f] transition-all"
          >
            <Avatar size="sm" url={avatar_url} initials={initials} />
          </button>
          {isDropdownOpen && (
            <div
              className="absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg"
              style={{ color: "var(--foreground)" }}
            >
              <Link
                href="/protected/profile"
                className="block px-4 py-2 text-sm hover:bg-[#d3a45f] hover:text-white transition-colors"
              >
                Account
              </Link>
              {role === "admin" && (
                <Link
                  href="/protected/testimony/admin"
                  className="block px-4 py-2 text-sm text-[var(--primary)] hover:bg-[#d3a45f] hover:text-white transition-colors"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={signOutAction}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-[#d3a45f] hover:text-white transition-colors"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}