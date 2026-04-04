import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/auth.store';
import { useMyRepairRequests } from '../hooks/useRepairRequests';
import RepairRequestCard from '../components/Dashboard/RepairRequestCard';
import LoadingSpinner from '../components/Common/LoadingSpinner';

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { data: requests, isLoading } = useMyRepairRequests();

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.firstName}! 👋
          </h1>
          <p className="text-gray-600 mt-1">Track and manage your repair requests</p>
        </div>
        <Link to="/repair/new" className="btn-primary">+ New Repair</Link>
      </div>

      {isLoading ? (
        <LoadingSpinner className="py-12" />
      ) : requests?.length ? (
        <div className="space-y-4">
          <h2 className="font-semibold text-gray-700">Your Repair Requests ({requests.length})</h2>
          {requests.map((req) => (
            <RepairRequestCard key={req.id} request={req} />
          ))}
        </div>
      ) : (
        <div className="card text-center py-16">
          <div className="text-6xl mb-4">📱</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No repairs yet</h2>
          <p className="text-gray-600 mb-6">Submit your first repair request to get started</p>
          <Link to="/repair/new" className="btn-primary inline-block">Submit a Repair</Link>
        </div>
      )}
    </div>
  );
}
