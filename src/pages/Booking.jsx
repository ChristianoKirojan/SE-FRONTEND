import { useState } from "react";
import TrainerCard from "../components/TrainerCard";
import HabitSelector from "../components/HabitSelector";

export default function Booking() {
  const [schedule, setSchedule] = useState([]);
  const [selectedDays, setSelectedDays] = useState([]);

  const trainers = [
    {
      name: "John",
      specialty: "Strength",
      image: "https://source.unsplash.com/400x300/?gym",
    },
    {
      name: "Anna",
      specialty: "Yoga",
      image: "https://source.unsplash.com/400x300/?yoga",
    },
  ];

  const handleBooking = (trainer) => {
    const newItem = {
      trainer: trainer.name,
      date: new Date().toLocaleDateString(),
      time: "07:00",
      days: selectedDays,
    };

    const updated = [...schedule, newItem];
    setSchedule(updated);
    localStorage.setItem("schedule", JSON.stringify(updated));
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Book Trainer</h1>

      <h2 className="font-semibold">Select Habit Days:</h2>
      <HabitSelector selected={selectedDays} setSelected={setSelectedDays} />

      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {trainers.map((t, i) => (
          <TrainerCard key={i} trainer={t} onBook={handleBooking} />
        ))}
      </div>
    </div>
  );
}