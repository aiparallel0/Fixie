import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Fixer } from '../types';
import Badge from '../components/Common/Badge';
import LoadingSpinner from '../components/Common/LoadingSpinner';

export default function FixersPage() {
  const { data: fixers, isLoading } = useQuery<Fixer[]>({
    queryKey: ['fixers'],
    queryFn: async () => {
      const { data } = await api.get('/fixers');
      return data.data || [];
    },
  });

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Independent Fixers</h1>
      <p className="text-gray-600 mb-8">Certified technicians available for on-demand repairs</p>

      {isLoading ? (
        <LoadingSpinner className="py-24" />
      ) : fixers?.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {fixers.map((fixer) => (
            <Link key={fixer.id} to={`/fixers/${fixer.id}`} className="card hover:shadow-md transition-shadow block">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-2xl">🔧</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{(fixer as any).user?.firstName} {(fixer as any).user?.lastName}</h3>
                    {fixer.isAvailable && <Badge variant="success">Available</Badge>}
                  </div>
                  <p className="text-sm text-gray-500">⭐ {fixer.rating.toFixed(1)} · {fixer.completedRepairs} repairs</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-3 line-clamp-2">{fixer.bio || 'Experienced repair technician'}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {fixer.skills?.slice(0, 3).map((skill) => (
                  <span key={skill} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{skill}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 text-gray-500">
          <div className="text-5xl mb-4">🔧</div>
          <p className="text-lg font-medium">No fixers available yet</p>
        </div>
      )}
    </div>
  );
}
