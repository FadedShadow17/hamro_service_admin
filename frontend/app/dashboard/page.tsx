export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1C3D5B]/80 backdrop-blur-xl rounded-xl p-6 border border-white/10">
          <h3 className="text-white/70 text-sm font-medium mb-2">Total Users</h3>
          <p className="text-3xl font-bold text-[#69E6A6]">-</p>
        </div>
        <div className="bg-[#1C3D5B]/80 backdrop-blur-xl rounded-xl p-6 border border-white/10">
          <h3 className="text-white/70 text-sm font-medium mb-2">Total Providers</h3>
          <p className="text-3xl font-bold text-[#69E6A6]">-</p>
        </div>
        <div className="bg-[#1C3D5B]/80 backdrop-blur-xl rounded-xl p-6 border border-white/10">
          <h3 className="text-white/70 text-sm font-medium mb-2">Pending Verifications</h3>
          <p className="text-3xl font-bold text-[#69E6A6]">-</p>
        </div>
        <div className="bg-[#1C3D5B]/80 backdrop-blur-xl rounded-xl p-6 border border-white/10">
          <h3 className="text-white/70 text-sm font-medium mb-2">Total Reports</h3>
          <p className="text-3xl font-bold text-[#69E6A6]">-</p>
        </div>
      </div>
    </div>
  );
}
