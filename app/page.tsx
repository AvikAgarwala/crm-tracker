'use client';

import Link from 'next/link';
import { MOCK_MACHINE_DATA } from '@/data/mock';
import SummaryCards from '@/components/SummaryCards';
import MachineList from '@/components/MachineList';
import Map from '@/components/Map';
import AIAlert from '@/components/AIAlert';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-full px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">CRM Tracker</h1>
                <p className="text-sm text-gray-600">Custom Hiring Centers - Machine Management</p>
              </div>
            </div>
            
            {/* Navigation Links */}
            <nav className="flex items-center gap-2">
              <Link
                href="/"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
              >
                Dashboard
              </Link>
              <Link
                href="/mobile-access"
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
              >
                📱 Mobile Access
              </Link>
              <Link
                href="/reports"
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
              >
                📊 Reports
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <div className="text-right hidden lg:block">
                <p className="text-sm text-gray-600">Last Updated</p>
                <p className="text-sm font-semibold text-gray-900">
                  {new Date().toLocaleTimeString()}
                </p>
              </div>
              <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-700 font-semibold">AD</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-full px-4 py-6 sm:px-6 lg:px-8">
        {/* AI Alerts Section - Full Width */}
        <div className="mb-6">
          <AIAlert />
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-280px)]">
          {/* Left Column - Summary Cards and Machine List */}
          <div className="lg:col-span-4 space-y-6 overflow-y-auto">
            <SummaryCards machines={MOCK_MACHINE_DATA} />
            <MachineList machines={MOCK_MACHINE_DATA} />
          </div>

          {/* Right Column - Map */}
          <div className="lg:col-span-8 h-[500px] lg:h-full">
            <Map machines={MOCK_MACHINE_DATA} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-8">
        <div className="max-w-full px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-600">
            © 2025 CRM Tracker. Prototype Dashboard for Machine Fleet Management.
          </p>
        </div>
      </footer>
    </div>
  );
}

