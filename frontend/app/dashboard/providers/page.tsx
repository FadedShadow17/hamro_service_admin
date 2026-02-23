import { ProviderTable } from '@/components/dashboard/ProviderTable';

export default function ProvidersPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8">Providers</h1>
      <ProviderTable />
    </div>
  );
}
