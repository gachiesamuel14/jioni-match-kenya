const mockUsers = [
  { id: 1, name: 'Amina from Nairobi', age: 26, county: 'Nairobi', distance: '3 km', bio: 'Love hiking and Sheng banter. Looking for genuine connection.', interests: 'Travel, Music, Food' },
  { id: 2, name: 'Brian from Mombasa', age: 29, county: 'Mombasa', distance: '12 km', bio: 'Coastal life, beach walks, and good vibes only.', interests: 'Beach, Business, Fitness' },
  { id: 3, name: 'Faith from Kisumu', age: 24, county: 'Kisumu', distance: '5 km', bio: 'Student mode. Loves lakeside sunsets and church community.', interests: 'Faith, Studies, Nature' },
  { id: 4, name: 'Kevin from Kiambu', age: 31, county: 'Kiambu', distance: '8 km', bio: 'Professional. Into coffee and weekend getaways.', interests: 'Coffee, Career, Travel' },
];

export default function Discover() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-kenya-green">Discover Nearby</h1>
      <p className="mb-4 text-gray-600">Location permission would show real nearby users. Demo with mock Kenyan profiles.</p>
      <div className="grid md:grid-cols-2 gap-6">
        {mockUsers.map(user => (
          <div key={user.id} className="bg-white p-6 rounded-xl shadow-lg border border-orange-100">
            <div className="h-48 bg-gradient-to-r from-kenya-gold to-orange-200 rounded-lg mb-4 flex items-center justify-center text-gray-600">
              Photo Placeholder
            </div>
            <h2 className="text-2xl font-bold">{user.name}, {user.age}</h2>
            <p className="text-kenya-green">{user.county} • {user.distance} away</p>
            <p className="my-2">{user.bio}</p>
            <p className="text-sm text-gray-500">Interests: {user.interests}</p>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-red-500 text-white py-2 rounded-full">Pass</button>
              <button className="flex-1 bg-kenya-green text-white py-2 rounded-full">Like</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}