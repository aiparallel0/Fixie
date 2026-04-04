import { RepairStatus } from '../../types';

const STEPS: { status: RepairStatus; label: string; icon: string }[] = [
  { status: RepairStatus.PENDING, label: 'Submitted', icon: '📋' },
  { status: RepairStatus.MATCHED, label: 'Matched', icon: '🎯' },
  { status: RepairStatus.IN_PROGRESS, label: 'In Progress', icon: '🔧' },
  { status: RepairStatus.COMPLETED, label: 'Completed', icon: '✅' },
];

interface Props { currentStatus: RepairStatus; }

export default function StatusTracker({ currentStatus }: Props) {
  const currentIndex = STEPS.findIndex((s) => s.status === currentStatus);

  if (currentStatus === RepairStatus.CANCELLED) {
    return (
      <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
        <span>❌</span>
        <span className="text-sm font-medium text-red-700">Request Cancelled</span>
      </div>
    );
  }

  return (
    <div className="flex items-center">
      {STEPS.map((step, i) => (
        <div key={step.status} className="flex items-center flex-1 last:flex-none">
          <div className={`flex flex-col items-center ${i <= currentIndex ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm border-2 ${
              i <= currentIndex ? 'border-blue-600 bg-blue-50' : 'border-gray-300 bg-white'
            }`}>
              {step.icon}
            </div>
            <span className="text-xs mt-1 font-medium text-center leading-tight">{step.label}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`flex-1 h-0.5 mb-4 mx-1 ${i < currentIndex ? 'bg-blue-600' : 'bg-gray-300'}`} />
          )}
        </div>
      ))}
    </div>
  );
}
