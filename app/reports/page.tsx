'use client';

import { useState } from 'react';
import Link from 'next/link';

type ReportView = 'utilization' | 'heatmap' | 'audit';

// Mock data for utilization trend
const utilizationData = [
  { month: 'May 2025', utilization: 45, color: 'bg-orange-500' },
  { month: 'Jun 2025', utilization: 62, color: 'bg-yellow-500' },
  { month: 'Jul 2025', utilization: 78, color: 'bg-green-500' },
  { month: 'Aug 2025', utilization: 85, color: 'bg-green-600' },
  { month: 'Sep 2025', utilization: 71, color: 'bg-green-500' },
  { month: 'Oct 2025', utilization: 58, color: 'bg-yellow-500' },
];

// Mock audit log data
const auditLogs = [
  {
    id: 1,
    timestamp: '2025-10-26 09:45:23',
    machineId: 'MH-001',
    eventType: 'Ignition ON',
    userId: 'CHC-PUNE-S-001',
    location: '18.5204, 73.8567',
  },
  {
    id: 2,
    timestamp: '2025-10-26 09:42:15',
    machineId: 'MH-003',
    eventType: 'Geo-fence Exit',
    userId: 'SYSTEM',
    location: '18.5196, 73.8553',
  },
  {
    id: 3,
    timestamp: '2025-10-26 09:38:47',
    machineId: 'MH-005',
    eventType: 'Ignition ON',
    userId: 'CHC-KOLHAPUR-E-003',
    location: '16.7050, 74.2433',
  },
  {
    id: 4,
    timestamp: '2025-10-26 09:35:12',
    machineId: 'MH-009',
    eventType: 'Ignition OFF',
    userId: 'CHC-NAGPUR-C-007',
    location: '21.1458, 79.0882',
  },
  {
    id: 5,
    timestamp: '2025-10-26 09:30:55',
    machineId: 'MH-007',
    eventType: 'Geo-fence Entry',
    userId: 'SYSTEM',
    location: '17.6599, 75.9064',
  },
  {
    id: 6,
    timestamp: '2025-10-26 09:28:33',
    machineId: 'MH-002',
    eventType: 'Maintenance Alert',
    userId: 'SYSTEM',
    location: '19.0760, 72.8777',
  },
  {
    id: 7,
    timestamp: '2025-10-26 09:25:18',
    machineId: 'MH-008',
    eventType: 'Ignition ON',
    userId: 'CHC-THANE-W-002',
    location: '19.2183, 72.9781',
  },
  {
    id: 8,
    timestamp: '2025-10-26 09:20:45',
    machineId: 'MH-006',
    eventType: 'Low Utilization Alert',
    userId: 'SYSTEM',
    location: '20.5937, 78.9629',
  },
  {
    id: 9,
    timestamp: '2025-10-26 09:15:22',
    machineId: 'MH-004',
    eventType: 'Offline Status',
    userId: 'SYSTEM',
    location: '19.9975, 73.7898',
  },
  {
    id: 10,
    timestamp: '2025-10-26 09:10:07',
    machineId: 'MH-010',
    eventType: 'Geo-fence Exit',
    userId: 'SYSTEM',
    location: '18.9690, 72.8205',
  },
  {
    id: 11,
    timestamp: '2025-10-26 09:05:44',
    machineId: 'MH-001',
    eventType: 'Work Session Complete',
    userId: 'CHC-PUNE-S-001',
    location: '18.5204, 73.8567',
  },
  {
    id: 12,
    timestamp: '2025-10-26 09:00:12',
    machineId: 'MH-003',
    eventType: 'Ignition ON',
    userId: 'CHC-PUNE-N-004',
    location: '18.5196, 73.8553',
  },
];

export default function ReportsPage() {
  const [activeView, setActiveView] = useState<ReportView>('utilization');

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-full px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-gray-600 hover:text-gray-900"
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
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
              </Link>
              <div className="bg-purple-600 p-2 rounded-lg">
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
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Reports & Analytics
                </h1>
                <p className="text-sm text-gray-600">
                  Data transparency and audit logs
                </p>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-sm text-gray-600">Generated</p>
              <p className="text-sm font-semibold text-gray-900">
                {new Date().toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-full px-4 py-6 sm:px-6 lg:px-8">
        {/* Report Selector Tabs */}
        <div className="bg-white rounded-xl shadow-md p-2 mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveView('utilization')}
            className={`flex-1 min-w-[200px] px-6 py-3 rounded-lg font-semibold transition ${
              activeView === 'utilization'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📈 Utilization Trend
          </button>
          <button
            onClick={() => setActiveView('heatmap')}
            className={`flex-1 min-w-[200px] px-6 py-3 rounded-lg font-semibold transition ${
              activeView === 'heatmap'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🗺️ Region Heatmap
          </button>
          <button
            onClick={() => setActiveView('audit')}
            className={`flex-1 min-w-[200px] px-6 py-3 rounded-lg font-semibold transition ${
              activeView === 'audit'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🔒 Audit Log Viewer
          </button>
        </div>

        {/* Content Area */}
        {activeView === 'utilization' && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Monthly Utilization Trend
              </h2>
              <p className="text-gray-600">
                Average fleet utilization over the last 6 months (May - Oct 2025)
              </p>
            </div>

            {/* Bar Chart */}
            <div className="space-y-6">
              {utilizationData.map((data, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-gray-700 min-w-[100px]">
                      {data.month}
                    </span>
                    <div className="flex-1 mx-4">
                      <div className="bg-gray-200 rounded-full h-8 overflow-hidden relative">
                        <div
                          className={`${data.color} h-full transition-all duration-500`}
                          style={{ width: `${data.utilization}%` }}
                        >
                        </div>
                        <div className="absolute inset-0 flex items-center justify-end px-3">
                          <span className="text-gray-900 font-bold text-sm drop-shadow-sm">
                            {data.utilization}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-gray-800 min-w-[60px] text-right">
                      {data.utilization}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Insights */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Peak Month</p>
                <p className="text-2xl font-bold text-green-700">August</p>
                <p className="text-sm text-green-600 mt-1">85% utilization</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Average</p>
                <p className="text-2xl font-bold text-blue-700">66.5%</p>
                <p className="text-sm text-blue-600 mt-1">6-month average</p>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Seasonal Pattern</p>
                <p className="text-2xl font-bold text-orange-700">↗️ ↘️</p>
                <p className="text-sm text-orange-600 mt-1">Monsoon peak detected</p>
              </div>
            </div>
          </div>
        )}

        {activeView === 'heatmap' && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Region vs. Utilization Heatmap
              </h2>
              <p className="text-gray-600">
                Geographic distribution of machine utilization across Maharashtra
              </p>
            </div>

            {/* Mock Heatmap */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-green-100 border-2 border-green-500 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-green-900 mb-2">
                  Pune Region
                </h3>
                <p className="text-4xl font-bold text-green-700 mb-2">88.5%</p>
                <p className="text-sm text-green-800">🔥 High Utilization</p>
                <p className="text-xs text-gray-600 mt-2">2 machines active</p>
              </div>

              <div className="bg-green-50 border-2 border-green-400 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-green-800 mb-2">
                  Nagpur Region
                </h3>
                <p className="text-4xl font-bold text-green-600 mb-2">81.5%</p>
                <p className="text-sm text-green-700">✅ Good Utilization</p>
                <p className="text-xs text-gray-600 mt-2">2 machines active</p>
              </div>

              <div className="bg-yellow-100 border-2 border-yellow-500 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-yellow-900 mb-2">
                  Kolhapur Region
                </h3>
                <p className="text-4xl font-bold text-yellow-700 mb-2">78%</p>
                <p className="text-sm text-yellow-800">⚡ Moderate</p>
                <p className="text-xs text-gray-600 mt-2">1 machine active</p>
              </div>

              <div className="bg-orange-100 border-2 border-orange-500 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-orange-900 mb-2">
                  Mumbai Region
                </h3>
                <p className="text-4xl font-bold text-orange-700 mb-2">18.5%</p>
                <p className="text-sm text-orange-800">⚠️ Low Utilization</p>
                <p className="text-xs text-gray-600 mt-2">2 machines, 1 idle</p>
              </div>

              <div className="bg-orange-100 border-2 border-orange-500 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-orange-900 mb-2">
                  Thane Region
                </h3>
                <p className="text-4xl font-bold text-orange-700 mb-2">25%</p>
                <p className="text-sm text-orange-800">⚠️ Low Utilization</p>
                <p className="text-xs text-gray-600 mt-2">1 machine idle</p>
              </div>

              <div className="bg-red-100 border-2 border-red-500 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-red-900 mb-2">
                  Nashik Region
                </h3>
                <p className="text-4xl font-bold text-red-700 mb-2">0%</p>
                <p className="text-sm text-red-800">❌ Offline</p>
                <p className="text-xs text-gray-600 mt-2">1 machine offline</p>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">
                💡 Recommendation
              </h3>
              <p className="text-sm text-blue-800">
                Consider reallocating machines from Mumbai and Thane regions to
                districts with higher demand. Immediate maintenance required for
                Nashik region machine.
              </p>
            </div>
          </div>
        )}

        {activeView === 'audit' && (
          <div className="space-y-6">
            {/* Transparency Banner */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-start gap-4">
                <div className="bg-white rounded-full p-3">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">
                    🔒 Immutable Blockchain-Based Audit Log
                  </h2>
                  <p className="text-green-100 leading-relaxed">
                    This tamper-proof log ensures <strong>100% data transparency</strong> for
                    subsidy verification, compliance auditing, and anti-fraud measures.
                    Every machine event is cryptographically secured and permanently recorded.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                      ✅ Tamper-Proof
                    </span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                      ✅ Real-Time Logging
                    </span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                      ✅ Subsidy Compliant
                    </span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                      ✅ Audit Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Audit Log Table */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  Real-Time Event Log
                </h2>
                <p className="text-sm text-gray-600">
                  Showing latest 12 events • Auto-refresh every 30 seconds
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Timestamp
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Machine ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Event Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        User/System ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Location
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {auditLogs.map((log) => (
                      <tr
                        key={log.id}
                        className="hover:bg-gray-50 transition"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                          {log.timestamp}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                            {log.machineId}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              log.eventType.includes('ON')
                                ? 'bg-green-100 text-green-800'
                                : log.eventType.includes('Alert')
                                ? 'bg-orange-100 text-orange-800'
                                : log.eventType.includes('Offline')
                                ? 'bg-red-100 text-red-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {log.eventType}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-700">
                          {log.userId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-gray-500">
                          {log.location}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing 12 of 24,567 total events
                  </p>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
                      Previous
                    </button>
                    <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition">
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Export Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="bg-white border-2 border-gray-300 hover:border-purple-500 rounded-xl p-6 text-left transition group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-purple-100 group-hover:bg-purple-600 p-2 rounded-lg transition">
                    <svg
                      className="w-6 h-6 text-purple-600 group-hover:text-white transition"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-800">Export CSV</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Download audit logs in CSV format
                </p>
              </button>

              <button className="bg-white border-2 border-gray-300 hover:border-purple-500 rounded-xl p-6 text-left transition group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-purple-100 group-hover:bg-purple-600 p-2 rounded-lg transition">
                    <svg
                      className="w-6 h-6 text-purple-600 group-hover:text-white transition"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-800">Generate PDF</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Create PDF report for compliance
                </p>
              </button>

              <button className="bg-white border-2 border-gray-300 hover:border-purple-500 rounded-xl p-6 text-left transition group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-purple-100 group-hover:bg-purple-600 p-2 rounded-lg transition">
                    <svg
                      className="w-6 h-6 text-purple-600 group-hover:text-white transition"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-800">Advanced Search</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Filter by date, machine, or event
                </p>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
