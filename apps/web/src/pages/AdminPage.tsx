import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';
import StatsCards from '../components/Admin/StatsCards';
import ApprovalTable from '../components/Admin/ApprovalTable';
import LoadingSpinner from '../components/Common/LoadingSpinner';

export default function AdminPage() {
  const [tab, setTab] = useState<'overview' | 'shops' | 'fixers' | 'requests'>('overview');
  const queryClient = useQueryClient();

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: async () => { const { data } = await api.get('/admin/stats'); return data.data; },
  });

  const { data: pendingShops } = useQuery({
    queryKey: ['admin', 'pending-shops'],
    queryFn: async () => { const { data } = await api.get('/admin/shops/pending'); return data.data || []; },
  });

  const { data: pendingFixers } = useQuery({
    queryKey: ['admin', 'pending-fixers'],
    queryFn: async () => { const { data } = await api.get('/admin/fixers/pending'); return data.data || []; },
  });

  const { data: allRequests } = useQuery({
    queryKey: ['admin', 'requests'],
    queryFn: async () => { const { data } = await api.get('/admin/repair-requests'); return data.data || []; },
  });

  const approveShopMutation = useMutation({
    mutationFn: (id: string) => api.put(`/admin/shops/${id}/approve`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin'] }),
  });
  const rejectShopMutation = useMutation({
    mutationFn: (id: string) => api.put(`/admin/shops/${id}/reject`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin'] }),
  });
  const approveFixerMutation = useMutation({
    mutationFn: (id: string) => api.put(`/admin/fixers/${id}/approve`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin'] }),
  });
  const rejectFixerMutation = useMutation({
    mutationFn: (id: string) => api.put(`/admin/fixers/${id}/reject`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin'] }),
  });

  const TABS = [
    { key: 'overview', label: '📊 Overview' },
    { key: 'shops', label: `🏪 Shops (${pendingShops?.length || 0})` },
    { key: 'fixers', label: `🔧 Fixers (${pendingFixers?.length || 0})` },
    { key: 'requests', label: '📋 Requests' },
  ];

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>

      <div className="flex gap-2 mb-6 border-b border-gray-200 overflow-x-auto">
        {TABS.map((t) => (
          <button key={t.key}
            onClick={() => setTab(t.key as any)}
            className={`pb-3 px-4 text-sm font-medium transition-colors whitespace-nowrap ${
              tab === t.key ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-gray-900'
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        statsLoading ? <LoadingSpinner /> : stats && <StatsCards stats={stats} />
      )}

      {tab === 'shops' && (
        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Pending Shop Approvals</h2>
          <ApprovalTable
            items={(pendingShops || []).map((s: any) => ({
              id: s.id, name: s.name, email: s.email, createdAt: s.createdAt, type: 'shop' as const,
            }))}
            onApprove={approveShopMutation.mutate}
            onReject={rejectShopMutation.mutate}
          />
        </div>
      )}

      {tab === 'fixers' && (
        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Pending Fixer Approvals</h2>
          <ApprovalTable
            items={(pendingFixers || []).map((f: any) => ({
              id: f.id,
              name: `${f.user?.firstName || ''} ${f.user?.lastName || ''}`.trim() || `Fixer ${f.id.slice(0, 6)}`,
              email: f.user?.email,
              createdAt: f.createdAt,
              type: 'fixer' as const,
            }))}
            onApprove={approveFixerMutation.mutate}
            onReject={rejectFixerMutation.mutate}
          />
        </div>
      )}

      {tab === 'requests' && (
        <div className="card overflow-x-auto">
          <h2 className="font-semibold text-gray-900 mb-4">All Repair Requests</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-left">
                <th className="pb-3 font-semibold text-gray-700">ID</th>
                <th className="pb-3 font-semibold text-gray-700">Status</th>
                <th className="pb-3 font-semibold text-gray-700">Condition</th>
                <th className="pb-3 font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(allRequests || []).map((r: any) => (
                <tr key={r.id}>
                  <td className="py-2 font-mono text-xs">{r.id.slice(0, 8).toUpperCase()}</td>
                  <td className="py-2"><span className="capitalize">{r.status.replace(/_/g, ' ').toLowerCase()}</span></td>
                  <td className="py-2 capitalize">{r.condition.replace(/_/g, ' ').toLowerCase()}</td>
                  <td className="py-2 text-gray-500">{new Date(r.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
