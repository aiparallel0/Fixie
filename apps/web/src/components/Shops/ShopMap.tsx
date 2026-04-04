interface Props {
  lat?: number;
  lng?: number;
  name?: string;
  className?: string;
}

export default function ShopMap({ lat, lng, name, className = '' }: Props) {
  // Stub component - requires Google Maps API key (VITE_GOOGLE_MAPS_API_KEY)
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!apiKey || apiKey === 'your-google-maps-api-key') {
    return (
      <div className={`bg-gray-100 rounded-xl flex items-center justify-center ${className}`}>
        <div className="text-center text-gray-500 p-8">
          <div className="text-4xl mb-2">🗺️</div>
          <p className="text-sm font-medium">Map not available</p>
          {lat && lng && (
            <a
              href={`https://www.google.com/maps?q=${lat},${lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 text-sm hover:underline mt-1 block"
            >
              Open in Google Maps ↗
            </a>
          )}
          <p className="text-xs text-gray-400 mt-2">Configure VITE_GOOGLE_MAPS_API_KEY</p>
        </div>
      </div>
    );
  }

  const src = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${lat},${lng}&zoom=15`;
  return (
    <iframe
      className={`rounded-xl border-0 ${className}`}
      src={src}
      title={`Map for ${name}`}
      loading="lazy"
      allowFullScreen
    />
  );
}
