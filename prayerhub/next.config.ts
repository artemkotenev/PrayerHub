import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      'tdcfkkxaqmnajqfpefca.supabase.co',
      // add other domains if needed
    ],
  },
  env: {
    NEXT_PUBLIC_SUPABASE_URL: 'https://tdcfkkxaqmnajqfpefca.supabase.co', 
    NEXT_PUBLIC_SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRkY2Zra3hhcW1uYWpxZnBlZmNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDcwMzM3NTUsImV4cCI6MjA2MjYwOTc1NX0.R6RdTCqUsyPsS3k2ooFwrGnl5rWjxyEnpSOkrAQCWUM'
  }
};

export default nextConfig;