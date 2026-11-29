import { UUID } from "crypto";
import { Timestamp } from "next/dist/server/lib/cache-handlers/types";

export type PHEvent = {
  id: number;
  name: string;
  date: Timestamp;
  description: string;
  rsvp: number;
  coordinates: [number, number];
  image: string;
  creator: UUID;
};
