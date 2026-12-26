export default function Profile() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-kenya-green">Create / Edit Profile</h1>
      <form className="space-y-4 bg-white p-6 rounded-lg shadow">
        <div>
          <label className="block font-medium">Full Name</label>
          <input type="text" className="w-full border p-2 rounded" placeholder="Your name" />
        </div>
        <div>
          <label className="block font-medium">Age</label>
          <input type="number" className="w-full border p-2 rounded" placeholder="25" />
        </div>
        <div>
          <label className="block font-medium">County</label>
          <select className="w-full border p-2 rounded">
            <option>Nairobi</option>
            <option>Mombasa</option>
            <option>Kisumu</option>
            <option>Kiambu</option>
            <option>Nakuru</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block font-medium">Bio</label>
          <textarea className="w-full border p-2 rounded" rows="4" placeholder="Tell people about yourself... Sheng is welcome!"></textarea>
        </div>
        <div>
          <label className="block font-medium">Interests</label>
          <input type="text" className="w-full border p-2 rounded" placeholder="Music, Travel, Faith, Business..." />
        </div>
        <div>
          <label className="block font-medium">Tribe / Background (optional)</label>
          <input type="text" className="w-full border p-2 rounded" />
        </div>
        <div>
          <label className="block font-medium">Religion / Lifestyle</label>
          <input type="text" className="w-full border p-2 rounded" placeholder="Christian, Muslim, Professional, Student..." />
        </div>
        <button type="button" className="w-full bg-kenya-green text-white py-3 rounded-full font-semibold">Save Profile</button>
      </form>
      <p className="mt-4 text-sm text-gray-500">Photo upload and GPS location will be added with backend integration (e.g. Supabase + Netlify).</p>
    </div>
  );
}