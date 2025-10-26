'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function MobileAccessPage() {
  const [activeScreen, setActiveScreen] = useState<'ivr' | 'sms'>('ivr');

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 py-8 px-4">
      {/* Back Navigation */}
      <div className="max-w-6xl mx-auto mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium"
        >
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
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Dashboard
        </Link>
      </div>

      {/* Page Header */}
      <div className="max-w-6xl mx-auto mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          📱 Mobile Access Simulation
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Experience how farmers without smartphones can access machine information
          via IVR/USSD and SMS
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side - Phone Mockup */}
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Feature Phone Interface
          </h2>
          
          {/* Screen Toggle */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveScreen('ivr')}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                activeScreen === 'ivr'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              IVR Call
            </button>
            <button
              onClick={() => setActiveScreen('sms')}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                activeScreen === 'sms'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              SMS Response
            </button>
          </div>

          {/* Phone Mockup */}
          <div className="relative">
            {/* Phone Frame */}
            <div className="w-[320px] h-[600px] bg-gray-900 rounded-[3rem] border-[14px] border-gray-900 shadow-2xl relative overflow-hidden">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-3xl z-10"></div>
              
              {/* Screen */}
              <div className="w-full h-full bg-white rounded-[2rem] overflow-y-auto">
                {activeScreen === 'ivr' ? (
                  /* IVR Call Screen */
                  <div className="flex flex-col items-center justify-center h-full p-6">
                    <div className="bg-green-500 rounded-full p-6 mb-8 animate-pulse">
                      <svg
                        className="w-16 h-16 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>

                    <h3 className="text-2xl font-bold text-gray-800 mb-2 text-center">
                      CRM Machine Tracker
                    </h3>
                    <p className="text-gray-600 mb-8 text-center text-sm">
                      Toll-Free IVR Service
                    </p>

                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-500 rounded-2xl p-6 mb-6 w-full">
                      <p className="text-center text-gray-700 text-sm mb-3 font-medium">
                        Call Now (Free)
                      </p>
                      <p className="text-center text-3xl font-bold text-green-700 tracking-wider">
                        1800-CRM-TRACK
                      </p>
                      <p className="text-center text-xl text-green-600 mt-2">
                        1800-276-87225
                      </p>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 w-full mb-4">
                      <p className="text-sm text-gray-700 font-semibold mb-2">
                        📞 IVR Menu Options:
                      </p>
                      <ul className="text-xs text-gray-600 space-y-1.5">
                        <li>• Press 1: Find nearest machine</li>
                        <li>• Press 2: Check machine status</li>
                        <li>• Press 3: Book a machine</li>
                        <li>• Press 4: Check booking status</li>
                        <li>• Press 9: Speak to operator</li>
                      </ul>
                    </div>

                    <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 w-full">
                      <p className="text-xs text-amber-800 text-center">
                        💡 Available in Hindi, English, Marathi, and 10+ regional languages
                      </p>
                    </div>
                  </div>
                ) : (
                  /* SMS Response Screen */
                  <div className="flex flex-col h-full">
                    {/* SMS Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <span className="text-indigo-600 font-bold text-sm">
                          CRM
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold">CRM Tracker</p>
                        <p className="text-xs text-indigo-200">MoA&FW Official</p>
                      </div>
                    </div>

                    {/* SMS Conversation */}
                    <div className="flex-1 p-4 space-y-4 bg-gray-50 overflow-y-auto">
                      {/* User Message */}
                      <div className="flex justify-end">
                        <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
                          <p className="text-sm">FIND ROTAVATOR KOLHAPUR</p>
                          <p className="text-xs text-indigo-200 mt-1">10:23 AM</p>
                        </div>
                      </div>

                      {/* System Message 1 */}
                      <div className="flex justify-start">
                        <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] shadow-sm">
                          <p className="text-sm text-gray-800">
                            🔍 Searching for available machines near Kolhapur...
                          </p>
                          <p className="text-xs text-gray-500 mt-1">10:23 AM</p>
                        </div>
                      </div>

                      {/* System Message 2 - Main Response */}
                      <div className="flex justify-start">
                        <div className="bg-green-50 border-2 border-green-500 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] shadow-md">
                          <p className="text-sm font-semibold text-green-900 mb-2">
                            ✅ Machine Found!
                          </p>
                          <div className="space-y-1.5 text-xs text-gray-700">
                            <p>
                              <span className="font-semibold">Machine:</span> Rotavator-M5
                            </p>
                            <p>
                              <span className="font-semibold">ID:</span> MH-005
                            </p>
                            <p>
                              <span className="font-semibold">Location:</span> CHC Kolhapur East
                            </p>
                            <p>
                              <span className="font-semibold">Distance:</span> 5 KM away
                            </p>
                            <p>
                              <span className="font-semibold">ETA:</span> 25 mins
                            </p>
                            <p>
                              <span className="font-semibold">Status:</span>{' '}
                              <span className="text-green-700 font-bold">Active</span>
                            </p>
                            <p>
                              <span className="font-semibold">Utilization:</span> 78%
                            </p>
                          </div>
                          <div className="mt-3 pt-3 border-t border-green-300">
                            <p className="text-xs text-green-800 font-medium">
                              📞 Call 1800-CRM-TRACK to book
                            </p>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            - MoA&FW CRM Tracker
                          </p>
                          <p className="text-xs text-gray-400 mt-1">10:24 AM</p>
                        </div>
                      </div>

                      {/* Additional Info Message */}
                      <div className="flex justify-start">
                        <div className="bg-blue-50 border border-blue-200 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] shadow-sm">
                          <p className="text-xs text-gray-700">
                            💡 Reply with BOOK MH-005 to reserve this machine
                          </p>
                          <p className="text-xs text-gray-500 mt-1">10:24 AM</p>
                        </div>
                      </div>
                    </div>

                    {/* SMS Input (Disabled in demo) */}
                    <div className="bg-white border-t border-gray-300 p-3 flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Type a message..."
                        disabled
                        className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm text-gray-400"
                      />
                      <button
                        disabled
                        className="bg-gray-300 rounded-full p-2"
                      >
                        <svg
                          className="w-5 h-5 text-gray-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Home Button */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-700 rounded-full"></div>
          </div>
        </div>

        {/* Right Side - Information */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🌾</span>
              Why Mobile Access Matters
            </h3>
            <div className="space-y-3 text-gray-700">
              <p className="text-sm leading-relaxed">
                <strong>65% of rural farmers</strong> in India still use feature phones
                without internet access. Our IVR/SMS system ensures{' '}
                <strong>zero digital divide</strong>.
              </p>
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                <p className="text-sm font-semibold text-green-900 mb-1">
                  ✅ Key Benefits:
                </p>
                <ul className="text-sm text-green-800 space-y-1 ml-4">
                  <li>• Works on any phone (no smartphone needed)</li>
                  <li>• No internet connection required</li>
                  <li>• Toll-free service (100% free)</li>
                  <li>• Multi-language support (15+ languages)</li>
                  <li>• Real-time machine availability</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              Usage Statistics
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-blue-600">12,500+</p>
                <p className="text-sm text-gray-600 mt-1">Daily IVR Calls</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-green-600">8,300+</p>
                <p className="text-sm text-gray-600 mt-1">SMS Queries/Day</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-purple-600">15+</p>
                <p className="text-sm text-gray-600 mt-1">Languages</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-orange-600">98%</p>
                <p className="text-sm text-gray-600 mt-1">Success Rate</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              How It Works
            </h3>
            <ol className="space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-white text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs">
                  1
                </span>
                <span>Farmer calls toll-free number or sends SMS</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-white text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs">
                  2
                </span>
                <span>System identifies nearest available machine</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-white text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs">
                  3
                </span>
                <span>Machine details sent via SMS or IVR voice</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-white text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs">
                  4
                </span>
                <span>Farmer can book machine instantly</span>
              </li>
            </ol>
          </div>

          <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-6">
            <h3 className="text-lg font-bold text-amber-900 mb-2 flex items-center gap-2">
              <span className="text-xl">💡</span>
              Pro Tip
            </h3>
            <p className="text-sm text-amber-800">
              Farmers can also use USSD codes like <strong>*123*456#</strong> to
              access quick machine information without making a call!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
