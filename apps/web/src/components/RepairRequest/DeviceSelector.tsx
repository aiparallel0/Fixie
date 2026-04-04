import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { devicesService } from '../../services/devices.service';
import { DeviceModel, DeviceType } from '../../types';
import LoadingSpinner from '../Common/LoadingSpinner';

interface Props {
  onSelect: (device: DeviceModel | null, customName?: string) => void;
  selected?: DeviceModel | null;
}

const DEVICE_TYPE_LABELS: Record<string, string> = {
  [DeviceType.PHONE]: '📱 Phone',
  [DeviceType.TABLET]: '📟 Tablet',
  [DeviceType.LAPTOP]: '💻 Laptop',
  [DeviceType.DESKTOP]: '🖥️ Desktop',
};

export default function DeviceSelector({ onSelect, selected }: Props) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<DeviceType | ''>('');
  const [useCustom, setUseCustom] = useState(false);
  const [customName, setCustomName] = useState('');

  const { data: devices, isLoading } = useQuery({
    queryKey: ['devices', filterType],
    queryFn: () => devicesService.getAll(filterType as DeviceType || undefined),
  });

  const filtered = devices?.filter((d) =>
    `${d.brand} ${d.model}`.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  if (useCustom) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <button onClick={() => setUseCustom(false)} className="text-blue-600 text-sm hover:underline">
            ← Back to device list
          </button>
        </div>
        <div>
          <label className="label">Device Name</label>
          <input className="input" value={customName}
            onChange={(e) => { setCustomName(e.target.value); onSelect(null, e.target.value); }}
            placeholder="e.g. My iPhone 11 Pro Max" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input className="input flex-1" value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search devices..." />
        <select className="input w-40" value={filterType}
          onChange={(e) => setFilterType(e.target.value as DeviceType | '')}>
          <option value="">All Types</option>
          {Object.entries(DEVICE_TYPE_LABELS).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <LoadingSpinner className="py-8" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto">
          {filtered.map((device) => (
            <button key={device.id}
              onClick={() => onSelect(device)}
              className={`text-left p-3 border rounded-lg transition-colors ${
                selected?.id === device.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}>
              <p className="font-medium text-sm">{device.brand} {device.model}</p>
              <p className="text-xs text-gray-500">{DEVICE_TYPE_LABELS[device.type]} · {device.releaseYear}</p>
            </button>
          ))}
        </div>
      )}

      <button type="button" onClick={() => setUseCustom(true)}
        className="text-sm text-blue-600 hover:underline">
        My device isn't listed →
      </button>
    </div>
  );
}
