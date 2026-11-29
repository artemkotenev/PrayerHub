"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button"; // adjust path if needed

export function NewSermonButton() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative w-full max-w-md mx-auto mt-8">
      <Button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        className="w-full py-4"
        variant="default"  // optional: you can change variant or size if you want
        size="default"
      >
        Schedule New Sermon / Teaching
      </Button>

      {menuOpen && (
        <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg p-4 z-10">
          <form className="flex flex-col gap-3">
            <label>
              Title:
              <input
                type="text"
                placeholder="Enter sermon or teaching title"
                className="w-full mt-1 border rounded px-2 py-1"
              />
            </label>

            <label>
              Date & Time:
              <input
                type="datetime-local"
                className="w-full mt-1 border rounded px-2 py-1"
              />
            </label>

            <label>
              Location:
              <input
                type="text"
                placeholder="Location"
                className="w-full mt-1 border rounded px-2 py-1"
              />
            </label>

            <label>
              Description:
              <textarea
                placeholder="Add some details..."
                className="w-full mt-1 border rounded px-2 py-1 resize-none"
                rows={3}
              />
            </label>

            <div className="flex justify-end gap-2 mt-2">
              <Button
                type="button"
                onClick={() => setMenuOpen(false)}
                variant="outline"
              >
                Cancel
              </Button>
              <Button type="submit" variant="default">
                Save
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}