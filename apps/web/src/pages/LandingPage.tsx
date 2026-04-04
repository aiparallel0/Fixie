import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import ShopCard from '../components/Shops/ShopCard';
import { Shop } from '../types';

const FEATURES = [
  { icon: '🔍', title: 'Find Nearby Repair Shops', desc: 'Browse verified repair shops in your area with ratings and reviews.' },
  { icon: '🔧', title: 'Certified Fixers', desc: 'Connect with approved individual technicians for on-demand repairs.' },
  { icon: '📦', title: 'Flexible Delivery', desc: 'Choose pickup, drop-off, or shop visit — whatever works for you.' },
  { icon: '⭐', title: 'Trusted Reviews', desc: 'Real reviews from real customers to help you make the right choice.' },
];

export default function LandingPage() {
  const { data: shops } = useQuery<Shop[]>({
    queryKey: ['shops', 'featured'],
    queryFn: async () => {
      const { data } = await api.get('/shops?limit=3');
      return data.data || [];
    },
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Get Your Gadget Fixed Fast 🔧
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Connect with trusted repair shops and certified fixers for phones, tablets, laptops and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/repair/new" className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors">
              Submit a Repair Request
            </Link>
            <Link to="/shops" className="border border-white text-white font-semibold px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors">
              Browse Repair Shops
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">Why Choose Fixie?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="text-center p-6">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">How It Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Describe Your Issue', desc: "Tell us what device you have and what's broken." },
              { step: '2', title: 'Get Matched', desc: 'Our algorithm finds the best shops or fixers near you.' },
              { step: '3', title: 'Track Your Repair', desc: 'Follow your repair in real time until it\'s done.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Shops */}
      {shops && shops.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Repair Shops</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {shops.map((shop) => <ShopCard key={shop.id} shop={shop} />)}
            </div>
            <div className="text-center mt-8">
              <Link to="/shops" className="btn-secondary inline-block">View All Shops →</Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 px-4 bg-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to get your device fixed?</h2>
        <p className="text-blue-100 mb-8">Join thousands of satisfied customers on Fixie.</p>
        <Link to="/auth/register" className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors inline-block">
          Get Started Free
        </Link>
      </section>
    </div>
  );
}
