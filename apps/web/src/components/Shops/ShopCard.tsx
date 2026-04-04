import { Link } from 'react-router-dom';
import { Shop } from '../../types';
import Badge from '../Common/Badge';

interface Props { shop: Shop; }

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map((star) => (
        <span key={star} className={star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'}>★</span>
      ))}
      <span className="text-sm text-gray-600 ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ShopCard({ shop }: Props) {
  return (
    <Link to={`/shops/${shop.id}`}
      className="card hover:shadow-md transition-shadow block">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
          {shop.logoUrl ? <img src={shop.logoUrl} alt={shop.name} className="w-full h-full object-cover rounded-lg" /> : '🏪'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900 truncate">{shop.name}</h3>
            {shop.isApproved && <Badge variant="success">Verified</Badge>}
          </div>
          <p className="text-sm text-gray-500 truncate">{shop.address}, {shop.city}</p>
          <StarRating rating={shop.rating} />
          <div className="mt-2 flex flex-wrap gap-1">
            {shop.specialties?.slice(0, 3).map((s) => (
              <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
