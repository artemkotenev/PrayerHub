import { SupabaseClient } from "@supabase/supabase-js";
import type { PHEvent } from "./eventType";


export async function getEvents(supabase: SupabaseClient):  Promise<PHEvent[]>
{
    const {data, error} = await supabase.from("event_table").select("*");

    if (error)
    {
        console.error(error);
        return[]
    }

    return (data ?? []).map( row => ({
        id: row.id, name: row.event_name, date: row.event_date,
        description: row.event_description, rsvp: row.rsvp_count, coordinates: [row.event_latitude, row.event_longitude],
        image: row.event_image, creator: row.event_creator,
    }));
}