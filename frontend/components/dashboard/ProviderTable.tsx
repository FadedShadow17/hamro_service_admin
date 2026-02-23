'use client';

import { useEffect, useState } from 'react';
import { getProviders, Provider } from '@/lib/api/admin.api';
import { HttpError } from '@/lib/api/http';

export function ProviderTable() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadProviders();
  }, []);

  const loadProviders = async () => {
    try {
      setLoading(true);
      const data = await getProviders();
      setProviders(data.providers);
      setError('');
    } catch (err) {
      if (err instanceof HttpError) {
        setError(err.message);
      } else {
        setError('Failed to load providers');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-white">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-400">Error: {error}</div>;
  }

  return (
    <div className="bg-[#1C3D5B]/80 backdrop-blur-xl rounded-xl border border-white/10 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#0A2640]">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Email</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Verification Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Created At</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {providers.map((provider) => (
              <tr key={provider.id} className="hover:bg-white/5">
                <td className="px-6 py-4 text-sm text-white">{provider.name}</td>
                <td className="px-6 py-4 text-sm text-white/70">{provider.email}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    provider.verificationStatus === 'verified'
                      ? 'bg-[#69E6A6]/20 text-[#69E6A6]'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {provider.verificationStatus}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-white/70">
                  {new Date(provider.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {providers.length === 0 && (
          <div className="p-8 text-center text-white/70">No providers found</div>
        )}
      </div>
    </div>
  );
}
