import { NextResponse } from 'next/server';
import { MOCK_MACHINE_DATA } from '@/data/mock';
import { AIInsight } from '@/types';

export async function GET() {
  // Find the two machines with lowest utilization
  const sortedByUtilization = [...MOCK_MACHINE_DATA].sort(
    (a, b) => a.utilizationPercentage - b.utilizationPercentage
  );

  const insights: AIInsight[] = [];

  // Get top 2 underutilized machines
  for (let i = 0; i < Math.min(2, sortedByUtilization.length); i++) {
    const machine = sortedByUtilization[i];
    
    if (machine.utilizationPercentage < 30 || machine.idleHours > 72) {
      insights.push({
        alert: 'High Risk Underutilization',
        machineId: machine.id,
        recommendation: `Consider reallocating ${machine.model} from ${machine.chcName} to a higher-demand district. Current utilization: ${machine.utilizationPercentage}%, Idle: ${machine.idleHours}hrs.`,
      });
    }
  }

  // Add additional insight for offline machines
  const offlineMachines = MOCK_MACHINE_DATA.filter(m => m.status === 'Offline');
  if (offlineMachines.length > 0) {
    insights.push({
      alert: 'Offline Equipment Detected',
      machineId: offlineMachines[0].id,
      recommendation: `Machine ${offlineMachines[0].id} has been offline for ${offlineMachines[0].idleHours} hours. Immediate maintenance check recommended at ${offlineMachines[0].chcName}.`,
    });
  }

  return NextResponse.json({ insights, timestamp: new Date().toISOString() });
}
