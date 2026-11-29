"use client";

import { useState, useEffect } from "react";
import EventCard from "./event-card";
import EventMapCard from "./events-map-card";
import { Input } from "@/components/ui/input";
import type { PHEvent } from "@/app/protected/events/components/eventType";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export default function EventDisplayer({ initialEvents }: { initialEvents: PHEvent[] }) {
    const [query, setQuery] = useState("");
    const [filtered, setFiltered] = useState<PHEvent[]>(initialEvents);
    const [distance, setDistance] = useState(10);
    const [origin, setOrigin] = useState({ latitude: 41.9029, longitude: 12.4534 });
    const [currentUserId, setCurrentUserId] = useState<string | null>(null);
    const [events, setEvents] = useState<PHEvent[]>(initialEvents);

    const router = useRouter();
    const supabase = createClient();


    useEffect(() => {
        async function getUser() {
        const {
        data: { user },
        } = await supabase.auth.getUser();
        if (user) setCurrentUserId(user.id);
        }
        getUser();
    }, [supabase]);

    // cba to use the goat one
    function approximateDistanceKm(
        userLatitude: number,
        userLongitude: number,
        eventCoordinates: [number, number]
    ) {
        const latDifference = eventCoordinates[0] - userLatitude;
        const longDifference =
        (eventCoordinates[1] - userLongitude) * Math.cos((userLatitude * Math.PI) / 180);

        return Math.sqrt(latDifference ** 2 + longDifference ** 2) * 111;
    }


    const createEvent = () => {
        router.push("/protected/create-event");
    };

    const handleUpdate = (eventId: number) => {
        router.push(`/protected/update-event?id=${eventId}`);
    };


    const handleSearch = () => {
        const word = query.toLowerCase();
        const result = events.filter((event) => event.name.toLowerCase().includes(word));
        setFiltered(result);
    };


    const handleDist = () => {
        const result = events.filter((event) => {
            const dist = approximateDistanceKm(origin.latitude, origin.longitude, event.coordinates);
            return dist <= distance;
        });
        setFiltered(result);
    };

    async function refreshEvents() {
        const { data, error } = await supabase.from("event_table").select("*");
        if (error) {
            console.error("Error fetching events:", error);
        return;
    }
        const newEvents: PHEvent[] = (data ?? []).map((row: any) => ({
        id: row.id,
        name: row.event_name,
        date: row.event_date,
        description: row.event_description,
        rsvp: row.rsvp_count,
        coordinates: [row.event_latitude, row.event_longitude],
        image: row.event_image,
        creator: row.event_creator,
        }));
        setEvents(newEvents);
        setFiltered(newEvents);
    }

    const rsvpUpdate = async (eventId: number) => 
    {
        const { data, error: fetchError } = await supabase
        .from("event_table")
        .select("rsvp_count")
        .eq("id", eventId)
        .single();

        if (fetchError) {
            console.error("Error fetching RSVP:", fetchError);
            return;
        }

        const currentCount = data?.rsvp_count ?? 0;

        const { error: updateError } = await supabase
        .from("event_table")
        .update({ rsvp_count: currentCount + 1 })
        .eq("id", eventId);

        if (updateError) {
        console.error("Error updating RSVP:", updateError);
        return;
        }

        await refreshEvents();
        };

        const handleDelete = async (eventId: number) => {
        const { error } = await supabase.from("event_table").delete().eq("id", eventId);
        if (error) {
        console.error("Error deleting event:", error);
        return;
    }

    setFiltered((prev) => prev.filter((event) => event.id !== eventId));
    };

    return (
        <div className="flex flex-row items-start justify-start min-h-screen bg-gray-100 gap-4 py-8 px-16">
        <div className="flex-1 max-w-sm bg-white rounded-2xl max-h-[70vh] shadow-lg p-6 flex flex-col gap-4">
        <div className="flex flex-row items-center mb-4 w-full">
            <h2 className="text-xl font-bold">Events</h2>
            <button
            onClick={createEvent}
            className="ml-auto px-4 py-2 bg-[var(--primary)] text-white rounded-xl hover:bg-[var(--accent)]"
            >
            Create Event
            </button>
        </div>
        <div className="flex flex-row items-center mb-4">
            <Input
            placeholder="Search for Events Here"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className=""
            />
            <button
            onClick={handleSearch}
            className="ml-2 px-4 py-2 bg-[var(--primary)] text-white rounded-xl hover:bg-[var(--accent)]"
            >
            Search
            </button>
        </div>
        <div className="flex items-center gap-4 mb-4 w-full">
            <input
                type="range"
                min={1}
                max={1000}
                value={distance}
                onChange={(e) => {
                    setDistance(Number(e.target.value));
                    handleDist();
                }}
                className="w-full h-2 accent-red-700"
            />

            <p className="w-40 text-right text-sm font-medium">{distance} km</p>
        </div>
        <div className="overflow-y-auto max-h-[50vh] pr-2">
            {filtered.map((event) => (
            <EventCard
                key={event.id}
                ph_event={event}
                currentUserId={currentUserId ?? undefined}
                onDeleteClick={handleDelete}
                onRSVPClick={rsvpUpdate}
                onUpdateClick={handleUpdate}
            />
            ))}
        </div>
        </div>
        <EventMapCard events={filtered} />
        </div>
    );
}
