"use client"

import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

export default async function EventSearchCard() {
    const router = useRouter();

    const createEvent = () => { router.push("/protected/create-event"); }

    return (
        <div className="flex-1 bg-white rounded-lg">
            <div className ="flex flex-row items-center mb-4 w-full">
                <h2 className="text-xl font-bold">Events</h2>
                <button onClick={createEvent} className="btn btn-primary ml-auto bg-[var(--primary)] p-2 text-white">Create Event</button>
            </div>

            <div className ="flex flex-row items-center mb-4">
                <Input name="Search Events" placeholder="Search for Events Here"/>
                <button className="btn btn-primary ml-2 bg-[var(--primary)] p-2 text-white">Search</button>
            </div>
        </div>
    );
}