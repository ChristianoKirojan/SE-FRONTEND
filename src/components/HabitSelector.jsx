export default function HabitSelector({ selected, setSelected }) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const toggleDay = (day) => {
    if (selected.includes(day)) {
      setSelected(selected.filter((d) => d !== day));
    } else {
      setSelected([...selected, day]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {days.map((day) => (
        <button
          key={day}
          onClick={() => toggleDay(day)}
          className={`px-3 py-1 rounded-full border ${
            selected.includes(day)
              ? "bg-yellow-400 text-white"
              : "bg-white"
          }`}
        >
          {day}
        </button>
      ))}
    </div>
  );
}
