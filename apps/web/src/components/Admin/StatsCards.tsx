interface StatCard { title: string; value: number | string; icon: string; color: string; }

interface Props {
  stats: {
    totalUsers: number;
    pendingShops: number;
    pendingFixers: number;
    pendingRequests: number;
  };
}

export default function StatsCards({ stats }: Props) {
  const cards: StatCard[] = [
    { title: 'Total Users', value: stats.totalUsers, icon: '👥', color: 'bg-blue-50 text-blue-700' },
    { title: 'Pending Shops', value: stats.pendingShops, icon: '🏪', color: 'bg-yellow-50 text-yellow-700' },
    { title: 'Pending Fixers', value: stats.pendingFixers, icon: '🔧', color: 'bg-purple-50 text-purple-700' },
    { title: 'Pending Requests', value: stats.pendingRequests, icon: '📋', color: 'bg-green-50 text-green-700' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.title} className={`card ${card.color}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-75">{card.title}</p>
              <p className="text-2xl font-bold mt-1">{card.value}</p>
            </div>
            <span className="text-3xl">{card.icon}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
