import { VerificationTable } from '@/components/dashboard/VerificationTable';

export default function VerificationsPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8">Verifications</h1>
      <VerificationTable />
    </div>
  );
}
