'use client';

interface FarmerAppModalProps {
  onClose: () => void;
}

export default function FarmerAppModal({ onClose }: FarmerAppModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl shadow-2xl max-w-md w-full p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">📱 Farmer Mobile App</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Phone Mockup */}
        <div className="bg-gray-900 rounded-[2.5rem] p-3 shadow-2xl">
          {/* Screen */}
          <div className="bg-white rounded-[2rem] overflow-hidden h-[600px] flex flex-col">
            {/* App Header */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-lg">🌾</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm">CHC मशीन ट्रैकर</p>
                    <p className="text-xs text-green-100">CHC Machine Tracker</p>
                  </div>
                </div>
                <button className="bg-white/20 p-2 rounded-lg">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              </div>
              <div className="bg-white/20 rounded-lg px-3 py-2 text-sm">
                <p className="text-green-100">📍 आपका स्थान / Your Location</p>
                <p className="font-semibold">कोल्हापुर, महाराष्ट्र</p>
                <p className="text-xs text-green-100">Kolhapur, Maharashtra</p>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
              {/* Nearest Machine Card */}
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-4 text-white mb-4 shadow-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs text-green-100">निकटतम मशीन / Nearest Machine</p>
                    <h3 className="text-lg font-bold mt-1">रोटावेटर-M5</h3>
                    <p className="text-sm">Rotavator MH-005</p>
                  </div>
                  <span className="bg-white text-green-600 px-3 py-1 rounded-full text-xs font-bold">
                    उपलब्ध
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="bg-white/20 rounded-lg p-2">
                    <p className="text-xs text-green-100">दूरी / Distance</p>
                    <p className="text-xl font-bold">5 KM</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-2">
                    <p className="text-xs text-green-100">समय / ETA</p>
                    <p className="text-xl font-bold">25 min</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm mb-3">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>CHC कोल्हापुर पूर्व / CHC Kolhapur East</span>
                </div>

                <button className="w-full bg-white text-green-700 font-bold py-3 rounded-lg hover:bg-green-50 transition">
                  बुकिंग अनुरोध करें
                  <br />
                  <span className="text-sm">Request Booking</span>
                </button>
              </div>

              {/* Quick Actions */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  त्वरित कार्य / Quick Actions
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:shadow-md transition">
                    <div className="text-2xl mb-1">📞</div>
                    <p className="text-xs font-semibold text-gray-800">कॉल करें</p>
                    <p className="text-xs text-gray-600">Call Now</p>
                  </button>
                  <button className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:shadow-md transition">
                    <div className="text-2xl mb-1">🗺️</div>
                    <p className="text-xs font-semibold text-gray-800">नेविगेट</p>
                    <p className="text-xs text-gray-600">Navigate</p>
                  </button>
                  <button className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:shadow-md transition">
                    <div className="text-2xl mb-1">💬</div>
                    <p className="text-xs font-semibold text-gray-800">संदेश</p>
                    <p className="text-xs text-gray-600">Message</p>
                  </button>
                  <button className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:shadow-md transition">
                    <div className="text-2xl mb-1">📊</div>
                    <p className="text-xs font-semibold text-gray-800">विवरण</p>
                    <p className="text-xs text-gray-600">Details</p>
                  </button>
                </div>
              </div>

              {/* Recent Bookings */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  हाल की बुकिंग / Recent Bookings
                </h3>
                <div className="space-y-2">
                  <div className="bg-white rounded-lg p-3 border border-gray-200">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-sm text-gray-800">
                        धान बुवाई मशीन / Paddy Seeder
                      </p>
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                        पूर्ण
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">MH-007 • 22 Oct 2025</p>
                    <p className="text-xs text-gray-500 mt-1">सोलापुर केंद्रीय / Solapur Central</p>
                  </div>

                  <div className="bg-white rounded-lg p-3 border border-gray-200">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-sm text-gray-800">
                        कटाई मशीन / Harvester
                      </p>
                      <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">
                        प्रगति में
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">MH-003 • 25 Oct 2025</p>
                    <p className="text-xs text-gray-500 mt-1">पुणे उत्तर / Pune North</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="bg-white border-t border-gray-200 p-2">
              <div className="grid grid-cols-4 gap-1">
                <button className="flex flex-col items-center py-2 text-green-600">
                  <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
                  </svg>
                  <span className="text-xs font-medium">होम</span>
                </button>
                <button className="flex flex-col items-center py-2 text-gray-500">
                  <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span className="text-xs">खोजें</span>
                </button>
                <button className="flex flex-col items-center py-2 text-gray-500">
                  <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs">इतिहास</span>
                </button>
                <button className="flex flex-col items-center py-2 text-gray-500">
                  <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-xs">प्रोफ़ाइल</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Info Text */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-800 font-semibold mb-1">
            🌐 Multilingual Support
          </p>
          <p className="text-xs text-blue-700">
            App available in Hindi, English, Marathi, and 12+ regional languages for
            maximum accessibility among small & marginal farmers.
          </p>
        </div>
      </div>
    </div>
  );
}
