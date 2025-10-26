export interface CRMMachine {
  id: string;
  model: string;
  status: 'Active' | 'Idle' | 'Offline';
  utilizationPercentage: number;
  idleHours: number;
  lastReported: string;
  lat: number;
  lng: number;
  chcName: string;
}

export interface AIInsight {
  alert: string;
  machineId: string;
  recommendation: string;
}
