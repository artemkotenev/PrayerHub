import { signInAction } from "@/app/actions";
import { FormMessage, Message } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import Image from "next/image";

export default async function Login(props: { searchParams: Promise<Message> }) {
  const searchParams = await props.searchParams;
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen font-inter"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <div className="mb-6">
        <Image
          src="/logo.png"
          alt="Logo"
          width={300}
          height={300}
          className="mx-auto"
        />
      </div>
      <div
        className="card w-full max-w-sm p-6 rounded-lg shadow-lg"
        style={{ backgroundColor: "white", color: "var(--foreground)" }}
      >
        <form className="flex-1 flex flex-col min-w-64">
          <h1 className="text-2xl font-medium">Sign in</h1>
          <div className="flex flex-col gap-2 [&>input]:mb-3 mt-8">
            <Label htmlFor="email">Email</Label>
            <Input name="email" placeholder="you@example.com" required />
            <div className="flex justify-between items-center">
              <Label htmlFor="password">Password</Label>
              <Link
                className="text-xs text-foreground underline"
                href="/forgot-password"
              >
                Forgot Password?
              </Link>
            </div>
            <Input
              type="password"
              name="password"
              placeholder="Your password"
              required
            />
            <SubmitButton className="btn btn-outline w-full text-white rounded-full py-4 border hover:bg-gray-300 hover:text-secondary-content hover:cursor-pointer" pendingText="Signing In..." formAction={signInAction}
              style={{
                backgroundColor: "var(--primary)",
              }}
              >
              Sign in
            </SubmitButton>
            <FormMessage message={searchParams} />
            <p className="text-sm text-foreground">
              Don't have an account?{" "}
              <Link className="text-foreground font-medium underline" href="/sign-up">
                Sign up
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}