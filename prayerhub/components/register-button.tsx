import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function RegisterButton() {
    return (
        <Button asChild size="sm" className="py-3 px-6 rounded-full text-white hover:bg-[var(--accent)]" variant={"default"}
        style={{
            backgroundColor: "var(--primary)",
          }}
        >
            <Link href="/sign-up">Sign up</Link>
        </Button>
    )
}