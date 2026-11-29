import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function LoginButton() {
    return (
        <Button asChild size="sm" className="py-3 px-6 rounded-full text-white hover:bg-[var(--accent)] hover:text-white" variant={"outline"}
        style={{
            backgroundColor: "black",
          }}
        >
        <Link href="/sign-in">Sign in</Link>
        </Button>
    )
}