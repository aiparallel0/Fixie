import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateRepairRequest } from '../hooks/useRepairRequests';
import DeviceSelector from '../components/RepairRequest/DeviceSelector';
import IssueForm from '../components/RepairRequest/IssueForm';
import DeliveryOptions from '../components/RepairRequest/DeliveryOptions';
import { DeviceModel, DeviceCondition, DeliveryType } from '../types';

const STEPS = ['Select Device', 'Describe Issue', 'Delivery Options'];

export default function NewRepairPage() {
  const navigate = useNavigate();
  const { mutate: createRequest, isPending } = useCreateRepairRequest();
  const [step, setStep] = useState(0);
  const [selectedDevice, setSelectedDevice] = useState<DeviceModel | null>(null);
  const [customDeviceName, setCustomDeviceName] = useState('');
  const [condition, setCondition] = useState<DeviceCondition | ''>('');
  const [description, setDescription] = useState('');
  const [deliveryType, setDeliveryType] = useState<DeliveryType | ''>('');

  const canProceed = [
    selectedDevice || customDeviceName,
    condition && description.trim().length > 10,
    deliveryType,
  ];

  const handleSubmit = () => {
    if (!condition || !deliveryType) return;
    createRequest({
      deviceModelId: selectedDevice?.id,
      customDeviceName: customDeviceName || undefined,
      condition: condition as DeviceCondition,
      issueDescription: description,
      deliveryType: deliveryType as DeliveryType,
    }, {
      onSuccess: (data) => navigate(`/repair/${data.id}`),
    });
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">New Repair Request</h1>
      <p className="text-gray-600 mb-8">Tell us about your device and the issue</p>

      {/* Step indicator */}
      <div className="flex items-center mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className={`flex flex-col items-center ${i <= step ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                i < step ? 'border-blue-600 bg-blue-600 text-white' : i === step ? 'border-blue-600 bg-blue-50' : 'border-gray-300'
              }`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className="text-xs mt-1 hidden sm:block">{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mb-4 mx-1 ${i < step ? 'bg-blue-600' : 'bg-gray-300'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="card">
        {step === 0 && (
          <DeviceSelector
            onSelect={(device, custom) => {
              setSelectedDevice(device);
              setCustomDeviceName(custom || '');
            }}
            selected={selectedDevice}
          />
        )}
        {step === 1 && (
          <IssueForm
            condition={condition}
            description={description}
            onConditionChange={setCondition}
            onDescriptionChange={setDescription}
          />
        )}
        {step === 2 && (
          <DeliveryOptions selected={deliveryType} onChange={setDeliveryType} />
        )}

        <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="btn-secondary flex-1">← Back</button>
          )}
          {step < STEPS.length - 1 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!canProceed[step]}
              className="btn-primary flex-1 disabled:opacity-50">
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canProceed[step] || isPending}
              className="btn-primary flex-1 disabled:opacity-50">
              {isPending ? 'Submitting...' : 'Submit Request 🚀'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
