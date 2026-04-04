import { DeliveryType } from '../../types';

const OPTIONS: { value: DeliveryType; label: string; icon: string; desc: string }[] = [
  { value: DeliveryType.PICKUP, label: 'Pickup', icon: '🚗', desc: 'We come to you and pick up your device' },
  { value: DeliveryType.DROP_OFF, label: 'Drop Off', icon: '📦', desc: 'You drop off your device at our location' },
  { value: DeliveryType.SHOP_VISIT, label: 'Shop Visit', icon: '🏪', desc: 'Visit the repair shop directly' },
];

interface Props {
  selected: DeliveryType | '';
  onChange: (type: DeliveryType) => void;
}

export default function DeliveryOptions({ selected, onChange }: Props) {
  return (
    <div className="space-y-3">
      <label className="label">How would you like to get your device repaired?</label>
      {OPTIONS.map((opt) => (
        <label key={opt.value}
          className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
            selected === opt.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
          }`}>
          <input type="radio" name="deliveryType" value={opt.value}
            checked={selected === opt.value}
            onChange={() => onChange(opt.value)} className="sr-only" />
          <span className="text-2xl">{opt.icon}</span>
          <div>
            <p className="font-medium text-sm">{opt.label}</p>
            <p className="text-xs text-gray-500">{opt.desc}</p>
          </div>
          {selected === opt.value && <span className="ml-auto text-blue-600">✓</span>}
        </label>
      ))}
    </div>
  );
}
