"use client";
import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./../../src/app/globals.css";
import Image from "next/image";

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

const EventCalendar = () => {
  const [value, onChange] = useState<Value>(new Date());

  // TEMPORARY EVENTS DATA
  const events = [
    {
      id: 1,
      title: "Morning Assembly",
      time: "08:00 AM",
      description:
        "Daily school assembly with prayers, announcements, and national anthem.",
    },
    {
      id: 2,
      title: "Mathematics Class",
      time: "09:00 AM",
      description: "Algebra and equations lesson with class exercises.",
    },
    {
      id: 3,
      title: "Science Lab",
      time: "11:00 AM",
      description: "Practical experiment on photosynthesis in the laboratory.",
    },
    {
      id: 4,
      title: "Lunch Break",
      time: "01:00 PM",
      description:
        "Students take their lunch break and refresh for afternoon sessions.",
    },
    {
      id: 5,
      title: "Computer Studies",
      time: "02:00 PM",
      description: "Introduction to HTML and CSS in the computer lab.",
    },
  ];

  return (
    <div className="bg-white p-4 rounded-md shadow-md">
      {/* Calendar */}
      <Calendar onChange={onChange} value={value} />

      {/* Events */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold my-2">Events</h1>
        <Image src="/moreDark.png" alt="moreDark" width={20} height={20} />
      </div>
      <div className="mt-6 flex flex-col gap-4">
        {events.map((event) => (
          <div
            key={event.id}
            className="border p-3 rounded-lg shadow-sm hover:shadow-md transition  even:border-t-lamaPurple odd:border-t-lamaSky"
          >
            <h3 className="font-semibold text-lg">{event.title}</h3>
            <p className="text-sm text-gray-500">{event.time}</p>
            <p className="text-gray-700 mt-1">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventCalendar;
