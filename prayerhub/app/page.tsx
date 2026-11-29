import Hero from "@/components/hero";
import ConnectSupabaseSteps from "@/components/tutorial/connect-supabase-steps";
import SignUpUserSteps from "@/components/tutorial/sign-up-user-steps";
import { hasEnvVars } from "@/utils/supabase/check-env-vars";
import Image from "next/image";
import LoginButton from "@/components/login-button";
import RegisterButton from "@/components/register-button";

export default function Page() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen font-inter"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <div className="mb-4">
        <Image
          src="/logo.png"
          alt="Logo"
          width={150}
          height={150}
          className="mx-auto"
        />
      </div>

      <h1
        className="text-xl font-medium mb-8"
        style={{ color: "var(--foreground)" }}
      >
        "All The Holy Content You Can Handle."
      </h1>

      <div className="flex space-x-4">
        <LoginButton />
        <RegisterButton />
      </div>
    </div>
  );
}