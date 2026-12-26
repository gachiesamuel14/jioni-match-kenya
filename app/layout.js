import './globals.css';

export const metadata = {
  title: 'Jioni Match Kenya - Location-Based Dating',
  description: 'Connect with people near you in Kenya. Location-based matchmaking by county, distance, interests, and more.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-orange-50 to-white min-h-screen">
        <header className="bg-kenya-green text-white p-4 shadow-md">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">Jioni Match</h1>
            <nav>
              <a href="/" className="mr-4 hover:underline">Home</a>
              <a href="/discover" className="mr-4 hover:underline">Discover</a>
              <a href="/profile" className="mr-4 hover:underline">Profile</a>
              <a href="/matches" className="hover:underline">Matches</a>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto p-4">{children}</main>
        <footer className="bg-gray-800 text-white p-4 text-center mt-8">
          <p>&copy; 2026 Jioni Match Kenya. Connect safely with people near you.</p>
        </footer>
      </body>
    </html>
  );
}