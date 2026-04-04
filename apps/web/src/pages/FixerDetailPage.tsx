import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import { Fixer } from '../types';
import Badge from '../components/Common/Badge';
import LoadingSpinner from '../components/Common/LoadingSpinner';

export default function FixerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: fixer, isLoading } = useQuery<Fixer>({
    queryKey: ['fixers', id],
    queryFn: async () => {
      const { data } = await api.get(`/fixers/${id}`);
      return data.data;
    },
  });

  if (isLoading) return <LoadingSpinner className="py-24" />;
  if (!fixer) return <div className="text-center py-24 text-gray-500">Fixer not found</div>;

  const user = (fixer as any).user;

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-6">
      <Link to="/fixers" className="text-sm text-blue-600 hover:underline">← Back to Fixers</Link>

      <div className="card">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl">🔧</div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">
                {user?.firstName} {user?.lastName}
              </h1>
              {fixer.isApproved && <Badge variant="success">Certified</Badge>}
              {fixer.isAvailable && <Badge variant="info">Available</Badge>}
            </div>
            <p className="text-gray-600">⭐ {fixer.rating.toFixed(1)} · {fixer.completedRepairs} repairs completed</p>
            {fixer.hourlyRate && <p className="text-sm text-gray-600 mt-1">${fixer.hourlyRate}/hr</p>}
          </div>
        </div>

        {fixer.bio && <p className="mt-4 text-gray-700">{fixer.bio}</p>}

        <div className="mt-6 grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Skills</h3>
            <div className="flex flex-wrap gap-1">
              {fixer.skills?.map((s) => (
                <span key={s} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Certifications</h3>
            <div className="flex flex-wrap gap-1">
              {fixer.certifications?.map((c) => (
                <span key={c} className="bg-green-50 text-green-700 px-2 py-1 rounded text-sm">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Link to="/repair/new" className="btn-primary block text-center w-full">
        Request Repair from This Fixer
      </Link>
    </div>
  );
}
