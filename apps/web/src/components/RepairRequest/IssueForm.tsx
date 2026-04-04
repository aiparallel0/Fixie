import { DeviceCondition } from '../../types';

const CONDITIONS: { value: DeviceCondition; label: string; icon: string }[] = [
  { value: DeviceCondition.CRACKED_SCREEN, label: 'Cracked Screen', icon: '📱' },
  { value: DeviceCondition.BATTERY_ISSUE, label: 'Battery Issue', icon: '🔋' },
  { value: DeviceCondition.WATER_DAMAGE, label: 'Water Damage', icon: '💧' },
  { value: DeviceCondition.NOT_TURNING_ON, label: 'Not Turning On', icon: '⚫' },
  { value: DeviceCondition.WORKING_WITH_ISSUES, label: 'Working with Issues', icon: '⚠️' },
  { value: DeviceCondition.OTHER, label: 'Other Issue', icon: '🔧' },
];

interface Props {
  condition: DeviceCondition | '';
  description: string;
  onConditionChange: (c: DeviceCondition) => void;
  onDescriptionChange: (d: string) => void;
}

export default function IssueForm({ condition, description, onConditionChange, onDescriptionChange }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <label className="label">What's wrong with your device?</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
          {CONDITIONS.map((c) => (
            <button key={c.value} type="button"
              onClick={() => onConditionChange(c.value)}
              className={`flex flex-col items-center p-3 border rounded-lg transition-colors ${
                condition === c.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
              }`}>
              <span className="text-2xl mb-1">{c.icon}</span>
              <span className="text-xs font-medium text-center">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="label">Describe the issue in detail</label>
        <textarea className="input min-h-[100px] resize-none" value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Please describe the problem in as much detail as possible. When did it start? What were you doing when it happened?" />
      </div>
    </div>
  );
}
