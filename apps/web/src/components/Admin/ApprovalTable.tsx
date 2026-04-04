interface ApprovalItem {
  id: string;
  name: string;
  email?: string;
  createdAt: string | Date;
  type: 'shop' | 'fixer';
}

interface Props {
  items: ApprovalItem[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  isLoading?: boolean;
}

export default function ApprovalTable({ items, onApprove, onReject, isLoading }: Props) {
  if (!items.length) {
    return <p className="text-center text-gray-500 py-8">No pending items</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left">
            <th className="pb-3 font-semibold text-gray-700">Name</th>
            <th className="pb-3 font-semibold text-gray-700 hidden sm:table-cell">Type</th>
            <th className="pb-3 font-semibold text-gray-700 hidden md:table-cell">Submitted</th>
            <th className="pb-3 font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {items.map((item) => (
            <tr key={item.id}>
              <td className="py-3">
                <p className="font-medium text-gray-900">{item.name}</p>
                {item.email && <p className="text-gray-500 text-xs">{item.email}</p>}
              </td>
              <td className="py-3 hidden sm:table-cell capitalize">{item.type}</td>
              <td className="py-3 hidden md:table-cell text-gray-500">
                {new Date(item.createdAt).toLocaleDateString()}
              </td>
              <td className="py-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => onApprove(item.id)}
                    disabled={isLoading}
                    className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-lg hover:bg-green-200 transition-colors disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => onReject(item.id)}
                    disabled={isLoading}
                    className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-lg hover:bg-red-200 transition-colors disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
