export default function Home() {
  return (
    <div className="text-center py-12">
      <h1 className="text-5xl font-bold text-kenya-green mb-4">Karibu to Jioni Match</h1>
      <p className="text-xl text-gray-700 mb-6 max-w-2xl mx-auto">
        Location-based dating for Kenyans. Find people near you in Nairobi, Mombasa, Kisumu, Kiambu, and across the country. Match by county, distance, interests, tribe, religion, and lifestyle.
      </p>
      <div className="flex justify-center gap-4 mb-8">
        <a href="/discover" className="bg-kenya-red text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition">
          Start Matching
        </a>
        <a href="/profile" className="border-2 border-kenya-green text-kenya-green px-8 py-3 rounded-full font-semibold hover:bg-kenya-green hover:text-white transition">
          Create Profile
        </a>
      </div>
      <div className="grid md:grid-cols-3 gap-6 mt-12 text-left">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-2">Nearby Matching</h3>
          <p>GPS-based discovery. See people within your preferred distance and county.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-2">Local Vibes</h3>
          <p>Filters for tribe, religion, student/professional/church mode, Sheng vibes.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-2">Safe & Real</h3>
          <p>Report system, verification tips, and real connections across Kenya.</p>
        </div>
      </div>
    </div>
  );
}