import { useState, useEffect } from 'react';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fungsi untuk fetch data dari API
  const fetchUser = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('https://randomuser.me/api/');
      
      if (!response.ok) {
        throw new Error('Gagal mengambil data');
      }
      
      const data = await response.json();
      setUser(data.results[0]);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Fetch user saat component pertama kali dimuat
  useEffect(() => {
    fetchUser();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-gray-300"></div>
          <p className="text-gray-300 mt-4 text-xl font-semibold">Loading Profile...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-2xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-red-400 mb-4">Error!</h2>
          <p className="text-gray-300 mb-6">{error}</p>
          <button 
            onClick={fetchUser}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">
            Random User Profile
          </h1>
        </div>

        {/* Profile Card */}
        <div className="bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-700 transform hover:scale-[1.02] transition-all duration-300">
          {/* Cover Background */}
          <div className="h-40 bg-gradient-to-r from-gray-700 to-gray-600"></div>
          
          {/* Profile Picture */}
          <div className="relative px-8 pb-8">
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={user.picture.large}
                  alt={`${user.name.first} ${user.name.last}`}
                  className="w-40 h-40 rounded-full border-8 border-gray-800 shadow-xl -mt-20 object-cover"
                />
              </div>
            </div>

            {/* User Info */}
            <div className="text-center mt-6">
              <h2 className="text-4xl font-bold text-white">
                {user.name.title} {user.name.first} {user.name.last}
              </h2>
              <p className="text-gray-400 text-lg mt-2">@{user.login.username}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 bg-gray-700 rounded-xl border border-gray-600 hover:bg-gray-650 transition-colors">
                <p className="text-3xl font-bold text-white">{user.dob.age}</p>
                <p className="text-gray-400 text-sm mt-1">Years Old</p>
              </div>
              <div className="text-center p-4 bg-gray-700 rounded-xl border border-gray-600 hover:bg-gray-650 transition-colors">
                <p className="text-3xl font-bold text-white">{user.registered.age}</p>
                <p className="text-gray-400 text-sm mt-1">Years Member</p>
              </div>
              <div className="text-center p-4 bg-gray-700 rounded-xl border border-gray-600 hover:bg-gray-650 transition-colors">
                <p className="text-3xl font-bold text-white">{user.nat}</p>
                <p className="text-gray-400 text-sm mt-1">Nationality</p>
              </div>
            </div>

            {/* Details Section */}
            <div className="mt-8 space-y-4">
              {/* Email */}
              <div className="flex items-center p-4 bg-gray-700 rounded-xl border border-gray-600 hover:bg-gray-650 transition-colors">
                <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-400 font-semibold">Email</p>
                  <p className="text-gray-200">{user.email}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center p-4 bg-gray-700 rounded-xl border border-gray-600 hover:bg-gray-650 transition-colors">
                <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-400 font-semibold">Phone</p>
                  <p className="text-gray-200">{user.phone}</p>
                </div>
              </div>

              {/* Cell */}
              <div className="flex items-center p-4 bg-gray-700 rounded-xl border border-gray-600 hover:bg-gray-650 transition-colors">
                <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-400 font-semibold">Cell</p>
                  <p className="text-gray-200">{user.cell}</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center p-4 bg-gray-700 rounded-xl border border-gray-600 hover:bg-gray-650 transition-colors">
                <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-400 font-semibold">Location</p>
                  <p className="text-gray-200">
                    {user.location.street.number} {user.location.street.name}, {user.location.city}, {user.location.state}, {user.location.country}
                  </p>
                </div>
              </div>

              {/* Birthday */}
              <div className="flex items-center p-4 bg-gray-700 rounded-xl border border-gray-600 hover:bg-gray-650 transition-colors">
                <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-400 font-semibold">Birthday</p>
                  <p className="text-gray-200">
                    {new Date(user.dob.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-8">
              <button 
                onClick={fetchUser}
                className="w-full bg-white hover:bg-gray-200 text-gray-900 font-bold py-4 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Generate New Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}