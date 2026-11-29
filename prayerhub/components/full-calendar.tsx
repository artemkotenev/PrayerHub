"use client"; // Mark this file as a Client Component

import React from "react";
import FullCalendar from "@fullcalendar/react";
import { EventContentArg } from '@fullcalendar/common';
import dayGridPlugin from "@fullcalendar/daygrid"; // a plugin!

export default function Calendar() {
  return (
    <FullCalendar
      plugins={[dayGridPlugin]}
      initialView="dayGridMonth"
      events={[
        { 
          title: "Prayer Power Hour",
          date: "2025-05-10T15:00:00",
          description: "Join us for a spiritual battery recharge. No gym shorts required, but knee flexibility encouraged.",
          location: "USYD"
        },
        { 
          title: "Psalms & Sandwiches - Theological Toasts",
          date: "2025-05-25T14:30:00",
          description: "We break bread and break down Psalms. BYO questions and condiments. Grace before mayo.",
          location: "USYD"
        },
        { 
          title: "Sermon on the Mount... of Muffins",
          date: "2025-05-31T11:00:00",
          description: "A morning message and baked goods that rise together. Come for the gospel, stay for the carbs.",
          location: "Parish Hall, USYD"
        },
        { 
          title: "Tongues of Fire & Toasted Marshmallows",
          date: "2025-06-08T18:00:00",
          description: "Pentecost reflections with campfire vibes. Expect warm hearts, warm snacks, and safe levels of flame.",
          location: "Chapel Courtyard"
        },
        { 
          title: "Bibleflix Night: The Sermon Strikes Back",
          date: "2025-06-15T19:30:00",
          description: "Faith-based film night with popcorn and parables. Pop quiz after? Maybe. Holy Spirit optional, but recommended.",
          location: "Lecture Hall 3"
        },
        { 
          title: "Splash Theology - Baptism & Buoyancy",
          date: "2025-06-29T09:00:00",
          description: "Learn the depths of baptism without sinking your schedule. Cannonballs discouraged. Spirit-led swimming encouraged.",
          location: "University Pool"
        }
      ]}
      eventTimeFormat={{
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    } as Intl.DateTimeFormatOptions}
      eventContent={renderEventContent}
      
      eventClick={(info) => {
        const event = info.event;
        const start = event.start?.toLocaleString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        });

        alert(
          `${event.title.toUpperCase()}
          Date & Time: ${start}
          Description: ${event.extendedProps.description}
          Location: ${event.extendedProps.location}`
        );
      }}
      eventDidMount={(info) => {
        // override default format for custom background colour
        info.el.style.backgroundColor = "grey";
        info.el.style.color = "white";
        info.el.style.border = "none";
        info.el.style.boxSizing = "border-box";
        info.el.style.padding = "4px";

        // reimplementing hover shadow
        info.el.addEventListener("mouseenter", () => {
        info.el.style.backgroundColor = "#C41E3A";
      ``});

        info.el.addEventListener("mouseleave", () => {
        info.el.style.backgroundColor = "grey";
        });
        
        
      }
    }
    />
  );
}

function renderEventContent(eventInfo: EventContentArg) {
  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span
          style={{
            flexGrow: 1,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
          title={eventInfo.event.title} // tooltip to see full title on hover
        >
          {eventInfo.event.title}
        </span>

        <span
          style={{
            flexShrink: 0,
            fontWeight: "bold",
            whiteSpace: "nowrap",
          }}
        >
          {eventInfo.timeText}
        </span>
      </div>

      <div
        style={{
          fontSize: "0.8em",
          marginTop: "4px",
          whiteSpace: "normal",
          overflow: "hidden",
          textOverflow: "ellipsis",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
        }}
      >
        {eventInfo.event.extendedProps.description}
      </div>
    </div>
  );
}