import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import { vendorService } from '../api/services';

const mockRows = [
  { id: 'VEN-1', name: 'Office Supplies Co', email: 'invoices@officesupplies.com' },
];

export default function VendorsPage() {
  const [rows, setRows] = useState(mockRows);

  useEffect(() => {
    vendorService.list()
      .then((response) => {
        const data = Array.isArray(response.data) ? response.data : [];
        if (data.length > 0) {
          const mapped = data.map((v) => ({
            id: v._id || v.id,
            name: v.name,
            email: v.email,
          }));
          setRows(mapped);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader title="Vendors" subtitle="Manage vendor master data used in AR workflows." />
      <DataTable
        columns={[
          { key: 'id', label: 'Vendor ID' },
          { key: 'name', label: 'Vendor Name' },
          { key: 'email', label: 'Contact Email' },
        ]}
        rows={rows}
      />
    </>
  );
}