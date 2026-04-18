import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import { supplierService } from '../api/services';

const mockRows = [
  { id: 'SUP-1', name: 'Acme Corp', email: 'billing@acme.com', phone: '555-0101', address: '123 Main St' },
];

export default function SuppliersPage() {
  const [rows, setRows] = useState(mockRows);

  useEffect(() => {
    supplierService.list()
      .then((response) => {
        const data = Array.isArray(response.data) ? response.data : [];
        if (data.length > 0) {
          const mapped = data.map((c) => ({
            id: c._id || c.id,
            name: c.name,
            email: c.email,
            phone: c.phone ?? '—',
            address: c.address ?? '—',
          }));
          setRows(mapped);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader title="Suppliers" subtitle="Manage supplier master data used in AP workflows." />
      <DataTable
        columns={[
          { key: 'id', label: 'Supplier ID' },
          { key: 'name', label: 'Supplier Name' },
          { key: 'email', label: 'Contact Email' },
          { key: 'phone', label: 'Phone' },
          { key: 'address', label: 'Address' },
        ]}
        rows={rows}
      />
    </>
  );
}