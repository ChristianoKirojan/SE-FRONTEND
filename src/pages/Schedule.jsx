import { useEffect, useState } from "react";
import ScheduleCard from "../components/ScheduleCard";

export default function Schedule() {
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("schedule")) || [];
    setSchedule(data);
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Your Schedule</h1>

      {schedule.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {schedule.map((item, i) => (
            <ScheduleCard key={i} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}