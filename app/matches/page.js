export default function Matches() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-kenya-green">Your Matches</h1>
      <div className="bg-white p-6 rounded-lg shadow mb-4">
        <h2 className="text-xl font-bold">Amina from Nairobi</h2>
        <p>Matched 2 days ago • 3 km away</p>
        <button className="mt-2 bg-kenya-green text-white px-4 py-2 rounded">Chat</button>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold">Brian from Mombasa</h2>
        <p>Matched yesterday • 12 km away</p>
        <button className="mt-2 bg-kenya-green text-white px-4 py-2 rounded">Chat</button>
      </div>
      <p className="mt-6 text-gray-600">Real-time chat and notifications coming with backend. Report / block available in full version.</p>
    </div>
  );
}