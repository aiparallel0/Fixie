import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import ShopCard from '../components/Shops/ShopCard';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import { Shop } from '../types';

export default function ShopsPage() {
  const { data: shops, isLoading } = useQuery<Shop[]>({
    queryKey: ['shops'],
    queryFn: async () => {
      const { data } = await api.get('/shops');
      return data.data || [];
    },
  });

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Repair Shops</h1>
        <p className="text-gray-600 mt-1">Browse verified repair shops near you</p>
      </div>
      {isLoading ? (
        <LoadingSpinner className="py-24" />
      ) : shops?.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shops.map((shop) => <ShopCard key={shop.id} shop={shop} />)}
        </div>
      ) : (
        <div className="text-center py-24 text-gray-500">
          <div className="text-5xl mb-4">🏪</div>
          <p className="text-lg font-medium">No shops available yet</p>
          <p className="text-sm mt-1">Check back soon as more shops join Fixie</p>
        </div>
      )}
    </div>
  );
}
