import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import { userService } from '../api/services';

const mockRows = [
  { id: 'USR-1', name: 'Admin User', role: 'admin', email: 'admin@company.com', status: 'Active' },
];

export default function UsersPage() {
  const [rows, setRows] = useState(mockRows);

  useEffect(() => {
    userService.list()
      .then((response) => {
        const data = Array.isArray(response.data) ? response.data : [];
        if (data.length > 0) {
          const mapped = data.map((u) => ({
            id: u._id || u.id,
            name: u.name,
            role: u.role,
            email: u.email,
            status: u.is_active ? 'Active' : 'Inactive',
          }));
          setRows(mapped);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader title="Users" subtitle="Admin-only user management page for role overview." />
      <DataTable
        columns={[
          { key: 'id', label: 'User ID' },
          { key: 'name', label: 'Full Name' },
          { key: 'role', label: 'Role' },
          { key: 'email', label: 'Email' },
          { key: 'status', label: 'Status' },
        ]}
        rows={rows}
      />
    </>
  );
}