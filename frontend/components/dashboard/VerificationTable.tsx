'use client';

import { useEffect, useState } from 'react';
import { getVerifications, approveVerification, Verification } from '@/lib/api/admin.api';
import { HttpError } from '@/lib/api/http';

export function VerificationTable() {
  const [verifications, setVerifications] = useState<Verification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [approving, setApproving] = useState<string | null>(null);

  useEffect(() => {
    loadVerifications();
  }, []);

  const loadVerifications = async () => {
    try {
      setLoading(true);
      const data = await getVerifications();
      setVerifications(data.verifications);
      setError('');
    } catch (err) {
      if (err instanceof HttpError) {
        setError(err.message);
      } else {
        setError('Failed to load verifications');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (providerId: string) => {
    try {
      setApproving(providerId);
      setError('');
      await approveVerification(providerId);
      setVerifications((prev) => prev.filter((v) => v.providerId !== providerId));
    } catch (err) {
      if (err instanceof HttpError) {
        setError(err.message);
      } else {
        setError('Failed to approve verification');
      }
    } finally {
      setApproving(null);
    }
  };

  if (loading) {
    return <div className="text-white">Loading...</div>;
  }

  if (error) {
    return (
      <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4">
        <div className="text-red-400 font-semibold mb-2">Error loading verifications</div>
        <div className="text-red-300 text-sm">{error}</div>
        <button
          onClick={loadVerifications}
          className="mt-3 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg text-sm transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#1C3D5B]/80 backdrop-blur-xl rounded-xl border border-white/10 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#0A2640]">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Provider Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Email</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Citizenship No.</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Service Role</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Documents</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-white">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {verifications.map((verification) => (
              <tr key={verification.id} className="hover:bg-white/5">
                <td className="px-6 py-4 text-sm text-white">{verification.providerName}</td>
                <td className="px-6 py-4 text-sm text-white/70">{verification.email}</td>
                <td className="px-6 py-4 text-sm text-white/70">{verification.citizenshipNumber || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-white/70">{verification.serviceRole || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-white/70">
                  <div className="flex flex-col gap-1">
                    {verification.documents.citizenshipFront && (
                      <a
                        href={verification.documents.citizenshipFront}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#69E6A6] hover:underline text-xs"
                      >
                        Citizenship Front
                      </a>
                    )}
                    {verification.documents.citizenshipBack && (
                      <a
                        href={verification.documents.citizenshipBack}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#69E6A6] hover:underline text-xs"
                      >
                        Citizenship Back
                      </a>
                    )}
                    {verification.documents.profileImage && (
                      <a
                        href={verification.documents.profileImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#69E6A6] hover:underline text-xs"
                      >
                        Profile Image
                      </a>
                    )}
                    {verification.documents.selfieImage && (
                      <a
                        href={verification.documents.selfieImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#69E6A6] hover:underline text-xs"
                      >
                        Selfie
                      </a>
                    )}
                    {!verification.documents.citizenshipFront &&
                      !verification.documents.citizenshipBack &&
                      !verification.documents.profileImage &&
                      !verification.documents.selfieImage && (
                        <span className="text-white/50 text-xs">No documents</span>
                      )}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    verification.verificationStatus === 'verified'
                      ? 'bg-[#69E6A6]/20 text-[#69E6A6]'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {verification.verificationStatus}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  {verification.verificationStatus === 'pending' ? (
                    <button
                      onClick={() => handleApprove(verification.providerId)}
                      disabled={approving === verification.providerId}
                      className="px-4 py-2 bg-[#69E6A6] text-[#0A2640] rounded-lg font-medium hover:bg-[#5dd195] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {approving === verification.providerId ? 'Approving...' : 'Approve'}
                    </button>
                  ) : (
                    <span className="text-white/50 text-sm">Approved</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {verifications.length === 0 && (
          <div className="p-8 text-center text-white/70">No pending verifications</div>
        )}
      </div>
    </div>
  );
}
