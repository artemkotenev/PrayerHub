"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import type { PHEvent } from "@/app/protected/events/components/eventType";
import EventUpdateForm from "./components/event-update-form";
import NavBar from "@/components/nav-bar";

const supabase = createClient();

function EventLoader() {
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id");
  const eventId = idParam ? Number(idParam) : null;
  const [event, setEvent] = useState<PHEvent | null>(null);

  useEffect(() => {
    if (!eventId) return;

    async function getEvent() {
      const { data, error } = await supabase
        .from("event_table")
        .select("*")
        .eq("id", eventId)
        .single();

      if (error) {
        console.error("Error fetching event:", error);
        return;
      }

      const fetchedEvent: PHEvent = {
        id: data.id,
        name: data.event_name,
        date: data.event_date,
        description: data.event_description,
        rsvp: data.rsvp_count,
        coordinates: [data.event_latitude, data.event_longitude],
        image: data.event_image,
        creator: data.event_creator,
      };

      setEvent(fetchedEvent);
    }

    getEvent();
  }, [eventId]);

  if (!event) return <p>Loading event...</p>;

  return (
    <div>
      <NavBar />
      <div className="flex flex-row items-start justify-center min-h-screen bg-gray-100 gap-4 py-8 px-16">
        <div className="flex-1 bg-white rounded-lg w-[90%] shadow-lg p-6 flex flex-col gap-4">
          <EventUpdateForm event={event} />
        </div>
      </div>
    </div>
  );
}

export default function UpdateEventPage() {
  return (
    <Suspense fallback={<p>Loading search parameters...</p>}>
      <EventLoader />
    </Suspense>
  );
}
