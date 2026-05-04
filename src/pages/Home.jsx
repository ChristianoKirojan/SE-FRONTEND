export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-black to-gray-800 text-white flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-5xl font-bold mb-4">Train Smarter 💪</h1>
      <p className="text-gray-300 mb-6">Build habits. Book trainers. Stay consistent.</p>
      <a
        href="/booking"
        className="bg-yellow-400 text-black px-6 py-3 rounded-full font-bold hover:bg-yellow-300"
      >
        Start Now
      </a>
    </div>
  );
}