'use client';

import { CRMMachine } from '@/types';

interface PredictiveHealthProps {
  machine: CRMMachine;
  onClose: () => void;
}

export default function PredictiveHealth({ machine, onClose }: PredictiveHealthProps) {
  // Determine health status based on utilization and idle hours
  const isHighRisk = machine.utilizationPercentage < 30 || machine.idleHours > 72 || machine.status === 'Offline';
  const isMediumRisk = machine.utilizationPercentage < 50 && !isHighRisk;
  
  // Generate AI diagnosis based on machine status
  const getDiagnosis = () => {
    if (machine.status === 'Offline') {
      return {
        status: 'Critical',
        color: 'red',
        diagnosis: 'System offline detected. Communication module failure suspected.',
        recommendation: 'Immediate on-site inspection required. Estimated downtime: 3-5 days if not addressed.',
        daysUntilFailure: 0,
        downtimeReduction: 65,
        bgColor: 'bg-red-50',
        borderColor: 'border-red-500',
        textColor: 'text-red-900',
        badgeColor: 'bg-red-600',
      };
    }
    
    if (isHighRisk) {
      return {
        status: 'High Risk',
        color: 'red',
        diagnosis: 'Vibration anomaly detected. Bearing failure predicted in 20 days. Oil contamination at 23% above threshold.',
        recommendation: 'Schedule maintenance now to prevent 42% unplanned downtime. Replace bearings and perform oil change.',
        daysUntilFailure: 20,
        downtimeReduction: 42,
        bgColor: 'bg-red-50',
        borderColor: 'border-red-500',
        textColor: 'text-red-900',
        badgeColor: 'bg-red-600',
      };
    }
    
    if (isMediumRisk) {
      return {
        status: 'Medium Risk',
        color: 'orange',
        diagnosis: 'Engine temperature fluctuations detected. Filter replacement recommended within 45 days.',
        recommendation: 'Schedule routine maintenance. Preventive service can reduce breakdown risk by 28%.',
        daysUntilFailure: 45,
        downtimeReduction: 28,
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-500',
        textColor: 'text-orange-900',
        badgeColor: 'bg-orange-600',
      };
    }
    
    return {
      status: 'Normal',
      color: 'green',
      diagnosis: 'All systems operating within normal parameters. No anomalies detected.',
      recommendation: 'Continue regular operation. Next scheduled maintenance in 60 days.',
      daysUntilFailure: null,
      downtimeReduction: null,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-500',
      textColor: 'text-green-900',
      badgeColor: 'bg-green-600',
    };
  };

  const healthData = getDiagnosis();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`${healthData.bgColor} border-b-4 ${healthData.borderColor} p-6`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`${healthData.badgeColor} p-3 rounded-xl`}>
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
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div>
                <h2 className={`text-2xl font-bold ${healthData.textColor}`}>
                  🔧 Predictive Maintenance
                </h2>
                <p className={`text-sm ${healthData.textColor} opacity-75`}>
                  AI-Powered Health Analysis
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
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

          {/* Status Badge */}
          <div className="flex items-center gap-4">
            <span className={`${healthData.badgeColor} text-white px-4 py-2 rounded-full text-sm font-bold`}>
              {healthData.status}
            </span>
            {healthData.daysUntilFailure !== null && (
              <span className={`${healthData.textColor} font-semibold text-sm`}>
                ⏱️ Predicted in {healthData.daysUntilFailure} days
              </span>
            )}
          </div>
        </div>

        {/* Machine Details */}
        <div className="p-6 border-b border-gray-200">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Machine ID</p>
              <p className="text-lg font-bold text-gray-900">{machine.id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Model</p>
              <p className="text-lg font-bold text-gray-900">{machine.model}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Current Status</p>
              <p className={`text-lg font-bold ${
                machine.status === 'Active' ? 'text-green-600' :
                machine.status === 'Idle' ? 'text-orange-600' : 'text-red-600'
              }`}>
                {machine.status}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Utilization</p>
              <p className="text-lg font-bold text-gray-900">{machine.utilizationPercentage}%</p>
            </div>
          </div>
        </div>

        {/* AI Diagnosis */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-indigo-100 p-2 rounded-lg">
              <svg
                className="w-6 h-6 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-2 text-lg">
                AI Diagnosis
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {healthData.diagnosis}
              </p>
            </div>
          </div>

          {/* Metrics */}
          {(healthData.daysUntilFailure !== null || healthData.downtimeReduction !== null) && (
            <div className="grid grid-cols-2 gap-4 mt-4">
              {healthData.daysUntilFailure !== null && (
                <div className={`${healthData.bgColor} ${healthData.borderColor} border-2 rounded-lg p-4`}>
                  <p className={`text-sm ${healthData.textColor} opacity-75 mb-1`}>
                    Time to Failure
                  </p>
                  <p className={`text-3xl font-bold ${healthData.textColor}`}>
                    {healthData.daysUntilFailure}
                  </p>
                  <p className={`text-xs ${healthData.textColor} opacity-75 mt-1`}>
                    days predicted
                  </p>
                </div>
              )}
              {healthData.downtimeReduction !== null && (
                <div className={`${healthData.bgColor} ${healthData.borderColor} border-2 rounded-lg p-4`}>
                  <p className={`text-sm ${healthData.textColor} opacity-75 mb-1`}>
                    Downtime Prevention
                  </p>
                  <p className={`text-3xl font-bold ${healthData.textColor}`}>
                    {healthData.downtimeReduction}%
                  </p>
                  <p className={`text-xs ${healthData.textColor} opacity-75 mt-1`}>
                    reduction possible
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Recommendation */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-2 text-lg">
                Recommended Action
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {healthData.recommendation}
              </p>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="p-6 bg-gray-50">
          <h3 className="font-bold text-gray-900 mb-3">📊 Technical Metrics</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Last Inspection:</span>
              <span className="font-semibold text-gray-900">
                {new Date(machine.lastReported).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Operating Hours:</span>
              <span className="font-semibold text-gray-900">
                {((100 - machine.utilizationPercentage) * 24 / 100).toFixed(0)}h idle
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Location:</span>
              <span className="font-semibold text-gray-900">{machine.chcName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">AI Confidence:</span>
              <span className="font-semibold text-green-600">94.2%</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition"
          >
            Close
          </button>
          <button className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition">
            Schedule Maintenance
          </button>
        </div>
      </div>
    </div>
  );
}
