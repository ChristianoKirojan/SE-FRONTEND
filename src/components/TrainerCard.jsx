export default function TrainerCard({ trainer, onBook }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition">
      <img src={trainer.image} className="w-full h-48 object-cover" />
      <div className="p-5">
        <h2 className="text-xl font-bold">{trainer.name}</h2>
        <p className="text-gray-500">{trainer.specialty}</p>
        <button
          onClick={() => onBook(trainer)}
          className="mt-4 w-full bg-yellow-400 py-2 rounded-lg font-semibold hover:bg-yellow-300"
        >
          Book Trainer
        </button>
      </div>
    </div>
  );
}
