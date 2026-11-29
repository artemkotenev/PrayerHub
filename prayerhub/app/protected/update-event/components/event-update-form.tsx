"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { createClient } from "@/utils/supabase/client";
import type { PHEvent } from "@/app/protected/events/components/eventType";

export default function EventUpdateForm({ event }: { event: PHEvent }) {
  const router = useRouter();
  const supabase = createClient();

  const [name, setName] = useState(event.name);
  const [description, setDescription] = useState(event.description);
  const [date, setDate] = useState(new Date(event.date).toISOString().split("T")[0]);
  const [latitude, setLatitude] = useState(String(event.coordinates[0]));
  const [longitude, setLongitude] = useState(String(event.coordinates[1]));
  const [image, setImage] = useState<File | null>(null);

  const updateEvent = async () => {
    const missingFields = [];
    if (!name) missingFields.push("Event Name");
    if (!description) missingFields.push("Description");
    if (!date) missingFields.push("Date");
    if (latitude === "") missingFields.push("Latitude");
    if (longitude === "") missingFields.push("Longitude");

    if (missingFields.length > 0) {
      alert(`Please fill in the following required field${missingFields.length > 1 ? "s" : ""}: ${missingFields.join(", ")}.`);
      return;
    }

    let imageUrl: string | null = event.image;

    if (image) {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (!user || userError) {
        router.push("/");
        return;
      }

      const imagePath = `${user.id}/${Date.now()}-${image.name}`;
      const { error: uploadError } = await supabase.storage.from("event-images").upload(imagePath, image);
      if (uploadError) {
        alert("Image upload failed");
        return;
      }
      const { data } = supabase.storage.from("event-images").getPublicUrl(imagePath);
      imageUrl = data.publicUrl;
    }

    const eventDate = new Date(`${date}T00:00:00`);
    if (isNaN(eventDate.getTime())) {
      alert("Invalid date.");
      return;
    }

    const { error: updateError } = await supabase
      .from("event_table")
      .update({
        event_name: name,
        event_date: eventDate.toISOString(),
        event_description: description,
        event_latitude: parseFloat(latitude),
        event_longitude: parseFloat(longitude),
        event_image: imageUrl,
      })
      .eq("id", event.id);

    if (updateError) {
      console.error(updateError);
      alert("Failed to update event");
      return;
    }

    alert("Event updated successfully");
    router.push("/protected/events");
  };

  return (
    <div className="flex-1 bg-white rounded-lg w-full p-4">
      <h2 className="text-xl font-bold p-2">Update Event</h2>
      <h3 className="text-m p-2">What is the name of your event?</h3>
      <Input value={name} onChange={(e) => setName(e.target.value)} className="mb-4 rounded-xl" />

      <h3 className="text-m p-2">Describe your event</h3>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        className="w-full border rounded-l px-3 py-2 h-40"
        placeholder="Write your event description here..."
      />

      <h3 className="text-m p-2">When is your event occurring?</h3>
      <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mb-4 rounded-xl" />

      <h3 className="text-m p-2">Latitude</h3>
      <Input type="number" step="any" value={latitude} onChange={(e) => setLatitude(e.target.value)} className="mb-4 rounded-xl" />

      <h3 className="text-m p-2">Longitude</h3>
      <Input type="number" step="any" value={longitude} onChange={(e) => setLongitude(e.target.value)} className="mb-4 rounded-xl" />

      <h3 className="text-m p-2">Image Upload (optional)</h3>
      <Input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] ?? null)} className="mb-4 rounded-xl" />

      <button onClick={updateEvent} className="ml-auto px-4 py-2 bg-[var(--primary)] text-white rounded-xl hover:bg-[var(--accent)]">
        Update Event
      </button>
    </div>
  );
}
