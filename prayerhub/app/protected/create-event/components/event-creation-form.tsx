"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { createClient } from "@/utils/supabase/client";

export default function EventCreationForm() {
  const router = useRouter();
  const supabase = createClient();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const createEvent = async () => {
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

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (!user || userError) {
      router.push("/");
      return;
    }

    let imageUrl: string | null = null;

    if (image) {
      const imagePath = `${user.id}/${Date.now()}-${image.name}`;
      const { error: uploadError } = await supabase.storage.from("event-images").upload(imagePath, image);
      if (uploadError) {
        alert("Image upload failed");
        return;
      }
      const { data } = supabase.storage.from("event-images").getPublicUrl(imagePath);
      imageUrl = data.publicUrl;
    }

    const eventDate = new Date(`${date}T00:00:00`); // for the timestamp formula
    if (isNaN(eventDate.getTime())) {
      alert("Invalid date.");
      return;
    }

    const { error: insertError } = await supabase.from("event_table").insert({
      event_name: name,
      event_date: eventDate.toISOString(),
      event_description: description,
      rsvp_count: 1,
      event_latitude: parseFloat(latitude),
      event_longitude: parseFloat(longitude),
      event_image: imageUrl,
      event_creator: user.id,
    });

    if (insertError) {
      console.error(insertError);
      alert("Failed to create event");
      return;
    }

    alert("Event created successfully");
    router.push("/protected/events");
  };

  return (
    <div className="flex-1 bg-white rounded-lg w-full p-4">
      <h2 className="text-xl font-bold p-2">Create New Event</h2>
      <h3 className="text-m p-2">What is the name of your event?</h3>
      <Input placeholder="Event Name" value={name} onChange={(event) => setName(event.target.value)} className="mb-4 rounded-xl" />
      <h3 className="text-m p-2">Describe your event</h3>
      <div>
        <textarea
          value={description}
          onChange={event => setDescription(event.target.value)}
          required
          className="w-full border rounded-l px-3 py-2 h-40"
          placeholder="Write your event description here..."
        />
      </div>
      <h3 className="text-m p-2">When is your event occurring?</h3>
      <Input type="date" value={date} onChange={(event) => setDate(event.target.value)} className="mb-4 rounded-xl" />
      <h3 className="text-m p-2">Latitude</h3>
      <Input type="number" step="any" placeholder="Latitude" value={latitude} onChange={(event) => setLatitude(event.target.value)} className="mb-4 rounded-xl" />
      <h3 className="text-m p-2">Longitude</h3>
      <Input type="number" step="any" placeholder="Longitude" value={longitude} onChange={(event) => setLongitude(event.target.value)} className="mb-4 rounded-xl" />
      <h3 className="text-m p-2">Image Upload (optional)</h3>
      <Input type="file" accept="image/*" onChange={(event) => setImage(event.target.files?.[0] ?? null)} className="mb-4 rounded-xl" />
      <button onClick={createEvent} className="ml-auto px-4 py-2 bg-[var(--primary)] text-white rounded-xl hover:bg-[var(--accent)]">Submit Event</button>
    </div>
  );
}
