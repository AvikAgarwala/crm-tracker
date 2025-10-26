'use client';

import { useState } from 'react';
import { CRMMachine } from '@/types';

interface MachineListProps {
  machines: CRMMachine[];
}

export default function MachineList({ machines }: MachineListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMachines = machines.filter(
    (machine) =>
      machine.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      machine.chcName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      machine.model.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const styles = {
      Active: 'bg-green-100 text-green-800',
      Idle: 'bg-orange-100 text-orange-800',
      Offline: 'bg-red-100 text-red-800',
    };
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  const isUnderutilized = (machine: CRMMachine) => {
    return machine.utilizationPercentage < 30 || machine.idleHours > 72;
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 lg:p-6">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Machine Fleet</h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search by ID, CHC, or Model..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          />
          <svg
            className="w-5 h-5 text-gray-400 absolute left-3 top-2.5"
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
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">
                ID
              </th>
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">
                Model
              </th>
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">
                CHC
              </th>
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">
                Status
              </th>
              <th className="text-right py-3 px-2 text-sm font-semibold text-gray-700">
                Util. %
              </th>
              <th className="text-right py-3 px-2 text-sm font-semibold text-gray-700">
                Idle Hrs
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredMachines.map((machine) => (
              <tr
                key={machine.id}
                className={`border-b border-gray-100 hover:bg-gray-50 transition ${
                  isUnderutilized(machine) ? 'bg-yellow-50' : ''
                }`}
              >
                <td className="py-3 px-2 text-sm font-medium text-gray-900">
                  {machine.id}
                  {isUnderutilized(machine) && (
                    <span className="ml-2 text-yellow-600" title="Underutilized">
                      ⚠️
                    </span>
                  )}
                </td>
                <td className="py-3 px-2 text-sm text-gray-700">
                  {machine.model}
                </td>
                <td className="py-3 px-2 text-sm text-gray-700">
                  {machine.chcName}
                </td>
                <td className="py-3 px-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(
                      machine.status
                    )}`}
                  >
                    {machine.status}
                  </span>
                </td>
                <td
                  className={`py-3 px-2 text-sm text-right font-semibold ${
                    machine.utilizationPercentage < 30
                      ? 'text-orange-600'
                      : 'text-gray-900'
                  }`}
                >
                  {machine.utilizationPercentage}%
                </td>
                <td
                  className={`py-3 px-2 text-sm text-right font-semibold ${
                    machine.idleHours > 72 ? 'text-orange-600' : 'text-gray-900'
                  }`}
                >
                  {machine.idleHours}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredMachines.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No machines found matching your search.
        </div>
      )}

      <div className="mt-4 text-sm text-gray-600">
        Showing {filteredMachines.length} of {machines.length} machines
      </div>
    </div>
  );
}
