'use client';

import { useEffect, useState } from 'react';
import { getReports, Report } from '@/lib/api/admin.api';
import { HttpError } from '@/lib/api/http';

export function ReportTable() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      setLoading(true);
      const data = await getReports();
      setReports(data.reports);
      setError('');
    } catch (err) {
      if (err instanceof HttpError) {
        setError(err.message);
      } else {
        setError('Failed to load reports');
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
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Subject</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Message</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {reports.map((report) => (
              <tr key={report.id} className="hover:bg-white/5">
                <td className="px-6 py-4 text-sm text-white">{report.name}</td>
                <td className="px-6 py-4 text-sm text-white/70">{report.email}</td>
                <td className="px-6 py-4 text-sm text-white/70">{report.subject}</td>
                <td className="px-6 py-4 text-sm text-white/70 max-w-md truncate">{report.message}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-2 py-1 rounded-full bg-[#69E6A6]/20 text-[#69E6A6] text-xs font-medium">
                    {report.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {reports.length === 0 && (
          <div className="p-8 text-center text-white/70">No reports found</div>
        )}
      </div>
    </div>
  );
}
