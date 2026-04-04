import { Link } from 'react-router-dom';
import { RepairRequest } from '../../types';
import { StatusBadge } from '../Common/Badge';

interface Props { request: RepairRequest; }

export default function RepairRequestCard({ request }: Props) {
  const deviceName = (request as any).deviceModel
    ? `${(request as any).deviceModel.brand} ${(request as any).deviceModel.model}`
    : request.customDeviceName || 'Unknown Device';

  return (
    <Link to={`/repair/${request.id}`}
      className="card hover:shadow-md transition-shadow cursor-pointer block">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{deviceName}</h3>
          <p className="text-sm text-gray-500 mt-0.5">
            {new Date(request.createdAt).toLocaleDateString()}
          </p>
        </div>
        <StatusBadge status={request.status} />
      </div>
      <p className="text-sm text-gray-600 line-clamp-2">{request.issueDescription}</p>
      <div className="mt-3 flex items-center gap-3 text-xs text-gray-500">
        <span className="capitalize">{request.condition.replace(/_/g, ' ').toLowerCase()}</span>
        <span>•</span>
        <span className="capitalize">{request.deliveryType.replace(/_/g, ' ').toLowerCase()}</span>
        {request.estimatedCost && (
          <>
            <span>•</span>
            <span className="font-medium text-green-600">${request.estimatedCost}</span>
          </>
        )}
      </div>
    </Link>
  );
}
