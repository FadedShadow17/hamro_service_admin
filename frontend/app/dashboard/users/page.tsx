import { UserTable } from '@/components/dashboard/UserTable';

export default function UsersPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8">Users</h1>
      <UserTable />
    </div>
  );
}
