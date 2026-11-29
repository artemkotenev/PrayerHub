import { signUpAction } from "@/app/actions";
import { FormMessage, Message } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import Image from "next/image";

export default async function Signup(props: {
  searchParams: Promise<Message>;
}) {
  const searchParams = await props.searchParams;
  if ("message" in searchParams) {
    return (
      <div className="w-full flex-1 flex items-center h-screen sm:max-w-md justify-center gap-2 p-4">
        <FormMessage message={searchParams} />
      </div>
    );
  }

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
        <form className="flex flex-col min-w-64 max-w-64 mx-auto">
          <h1 className="text-2xl font-medium">Sign up</h1>
          <p className="text-sm text text-foreground">
            Already have an account?{" "}
            <Link className="text-primary font-medium underline" href="/sign-in">
              Sign in
            </Link>
          </p>
          <div className="flex flex-col gap-2 [&>input]:mb-3 mt-8">
            <div className="flex justify-between items-center gap-4">
              <div>
                <Label htmlFor="firstname">First Name</Label>
                <Input name="firstname" placeholder="Your firstname" required />
              </div>
              <div>
                <Label htmlFor="lastname">Last Name</Label>
                <Input name="lastname" placeholder="Your lastname" required />
              </div>
            </div>
            <Label htmlFor="email">Email</Label>
            <Input name="email" placeholder="you@example.com" required />
            <Label htmlFor="password">Password</Label>
            <Input
              type="password"
              name="password"
              placeholder="Your password"
              minLength={6}
              required
            />
            <SubmitButton className="btn btn-outline w-full rounded-xl py-4 border text-white hover:bg-[var(--accent)]" formAction={signUpAction} pendingText="Signing up..."
              style={{
                backgroundColor: "var(--primary)",
              }}
            >
              Sign up
            </SubmitButton>
            <FormMessage message={searchParams} />
          </div>
        </form>
      </div>
    </div>
  );
}
