import React from "react";

const Announcement = () => {
  const announcements = [
    {
      id: 1,
      title: "PTA Meeting",
      time: "2025-09-20 10:00 AM",
      description:
        "Parents and teachers will gather to discuss student performance and school improvements.",
    },
    {
      id: 2,
      title: "Sports Day",
      time: "2025-09-25 09:00 AM",
      description:
        "Annual inter-house sports competition at the school playground.",
    },
    {
      id: 3,
      title: "Public Holiday",
      time: "2025-10-01",
      description:
        "School will remain closed in observance of Independence Day.",
    },
    {
      id: 4,
      title: "Mid-Term Exams",
      time: "2025-10-15 08:00 AM",
      description:
        "Mid-term examinations will begin for all classes. Students should be punctual.",
    },
    {
      id: 5,
      title: "Cultural Day",
      time: "2025-10-30 11:00 AM",
      description:
        "Students will showcase different cultural attires, foods, and performances.",
    },
  ];

  return (
    <div className="bg-white p-4 rounded-md shadow-md">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Announcements</h1>
        <span className="text-xs text-gray-400 cursor-pointer hover:underline">
          View All
        </span>
      </div>

      {/* Announcements List */}
      <div className="flex flex-col gap-4 mt-4">
        {announcements.map((item) => (
          <div
            key={item.id}
            className="bg-lamaSkylight rounded-md p-4 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">{item.title}</h2>
              <span className="text-xs bg-white rounded-md p-2 text-gray-500">
                {item.time}
              </span>
            </div>
            <p className="text-sm text-gray-700 mt-2">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Announcement;
