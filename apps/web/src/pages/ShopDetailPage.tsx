import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import { Shop } from '../types';
import ShopMap from '../components/Shops/ShopMap';
import Badge from '../components/Common/Badge';
import LoadingSpinner from '../components/Common/LoadingSpinner';

export default function ShopDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: shop, isLoading } = useQuery<Shop>({
    queryKey: ['shops', id],
    queryFn: async () => {
      const { data } = await api.get(`/shops/${id}`);
      return data.data;
    },
  });

  if (isLoading) return <LoadingSpinner className="py-24" />;
  if (!shop) return <div className="text-center py-24 text-gray-500">Shop not found</div>;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
      <Link to="/shops" className="text-sm text-blue-600 hover:underline">← Back to Shops</Link>

      <div className="card">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center text-3xl">🏪</div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{shop.name}</h1>
              {shop.isApproved && <Badge variant="success">Verified</Badge>}
            </div>
            <p className="text-gray-600">{shop.address}, {shop.city}, {shop.state}</p>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-yellow-400">{'★'.repeat(Math.round(shop.rating))}{'☆'.repeat(5-Math.round(shop.rating))}</span>
              <span className="text-sm text-gray-600">{shop.rating.toFixed(1)} ({shop.reviewCount} reviews)</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {shop.specialties?.map((s) => (
            <span key={s} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">{s}</span>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div><span className="text-gray-500">Phone:</span> <a href={`tel:${shop.phone}`} className="text-blue-600">{shop.phone}</a></div>
          <div><span className="text-gray-500">Email:</span> <a href={`mailto:${shop.email}`} className="text-blue-600">{shop.email}</a></div>
        </div>
      </div>

      <ShopMap lat={shop.lat} lng={shop.lng} name={shop.name} className="w-full h-64" />

      <Link to="/repair/new" className="btn-primary block text-center w-full">
        Request Repair at This Shop
      </Link>
    </div>
  );
}
