import { useParams, useNavigate } from 'react-router-dom';
import { useRepairRequest, useCancelRepairRequest } from '../hooks/useRepairRequests';
import { useAuthStore } from '../store/auth.store';
import StatusTracker from '../components/Dashboard/StatusTracker';
import { StatusBadge } from '../components/Common/Badge';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import { RepairStatus } from '../types';

export default function RepairDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const { data: request, isLoading } = useRepairRequest(id!);
  const { mutate: cancel, isPending: isCancelling } = useCancelRepairRequest();

  if (isLoading) return <LoadingSpinner className="py-24" />;
  if (!request) return <div className="text-center py-24 text-gray-500">Request not found</div>;

  const deviceName = (request as any).deviceModel
    ? `${(request as any).deviceModel.brand} ${(request as any).deviceModel.model}`
    : request.customDeviceName || 'Unknown Device';

  const canCancel = request.status === RepairStatus.PENDING || request.status === RepairStatus.MATCHED;

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <button onClick={() => navigate('/dashboard')} className="text-sm text-blue-600 hover:underline mb-2 block">
            ← Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{deviceName}</h1>
          <p className="text-gray-500 text-sm mt-1">Request #{id?.slice(0, 8).toUpperCase()}</p>
        </div>
        <StatusBadge status={request.status} />
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Repair Progress</h2>
        <StatusTracker currentStatus={request.status as RepairStatus} />
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Issue Details</h2>
        <dl className="space-y-3">
          <div>
            <dt className="text-sm text-gray-500">Condition</dt>
            <dd className="font-medium capitalize">{request.condition.replace(/_/g, ' ').toLowerCase()}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Description</dt>
            <dd className="text-gray-700">{request.issueDescription}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Delivery Type</dt>
            <dd className="font-medium capitalize">{request.deliveryType.replace(/_/g, ' ').toLowerCase()}</dd>
          </div>
          {request.estimatedCost && (
            <div>
              <dt className="text-sm text-gray-500">Estimated Cost</dt>
              <dd className="font-medium text-green-600">${request.estimatedCost}</dd>
            </div>
          )}
          {request.finalCost && (
            <div>
              <dt className="text-sm text-gray-500">Final Cost</dt>
              <dd className="font-medium text-green-700">${request.finalCost}</dd>
            </div>
          )}
          {request.scheduledAt && (
            <div>
              <dt className="text-sm text-gray-500">Scheduled At</dt>
              <dd className="font-medium">{new Date(request.scheduledAt).toLocaleString()}</dd>
            </div>
          )}
        </dl>
      </div>

      {canCancel && request.customerId === user?.id && (
        <div className="card border-red-200">
          <h2 className="font-semibold text-gray-900 mb-2">Cancel Request</h2>
          <p className="text-sm text-gray-600 mb-4">
            Once cancelled, this cannot be undone.
          </p>
          <button
            onClick={() => cancel(id!, { onSuccess: () => navigate('/dashboard') })}
            disabled={isCancelling}
            className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors text-sm disabled:opacity-50"
          >
            {isCancelling ? 'Cancelling...' : 'Cancel Request'}
          </button>
        </div>
      )}
    </div>
  );
}
