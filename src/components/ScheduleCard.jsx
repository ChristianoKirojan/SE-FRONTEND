export default function ScheduleCard({ item }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow border-l-4 border-yellow-400">
      <h3 className="font-bold text-lg">{item.trainer}</h3>
      <p>📅 {item.date}</p>
      <p>⏰ {item.time}</p>
      <p>🔁 {item.days?.join(", ")}</p>
    </div>
  );
}