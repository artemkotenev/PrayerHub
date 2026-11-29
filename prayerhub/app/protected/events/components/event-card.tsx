"use client";

import React, { useState } from "react";
import { PHEvent } from "./eventType";

interface EventCardObjects {
  ph_event: PHEvent;
  currentUserId?: string;
  onDeleteClick?: (eventId: number) => void;
  onRSVPClick?: (eventId: number) => void;
  onUpdateClick?: (eventId: number) => void;
}

export default function EventCard({ ph_event, currentUserId, onDeleteClick, onRSVPClick, onUpdateClick}: EventCardObjects) {
  const isCreator = currentUserId === ph_event.creator;

  const date = new Date(ph_event.date);
  const ddmmmyy = date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });

  return (
    <div className="flex-1 max-w-sm bg-white rounded-lg p-6">
      <img src={ph_event.image} className="w-full h-48 object-contain rounded-md mb-4" />
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold">{ph_event.name}</h2>
        <button className="ml-auto px-4 py-2 bg-[var(--primary)] text-white rounded-xl hover:bg-[var(--accent)]" onClick={() => onRSVPClick?.(ph_event.id)}>
          RSVP
        </button>
      </div>
      <div className="flex items-center justify-between mb-2">
        {ph_event.date && <p className="text-gray-700">{ddmmmyy}</p>}
        <p className="text-gray-700">Attendees: {ph_event.rsvp}</p>
      </div>
      <p className="text-gray-700">{ph_event.description}</p>

      {isCreator && (
        <div className="flex flex-row items-center mb-4 py-4">
          <button onClick={() => onUpdateClick?.(ph_event.id)} className="px-4 py-2 bg-[var(--primary)] text-white rounded-xl hover:bg-[var(--accent)]">
            Update
          </button>
          <button onClick={() => onDeleteClick?.(ph_event.id)} className="ml-auto px-4 py-2 bg-[var(--primary)] text-white rounded-xl hover:bg-[var(--accent)]">
            Delete
          </button>
        </div>

        
      )}
    </div>
  );
}
