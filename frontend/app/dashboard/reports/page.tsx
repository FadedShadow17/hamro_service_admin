import { ReportTable } from '@/components/dashboard/ReportTable';

export default function ReportsPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8">Reports</h1>
      <ReportTable />
    </div>
  );
}
