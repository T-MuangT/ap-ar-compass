import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import FilterBar from '../components/FilterBar';
import StatusBadge from '../components/StatusBadge';
import { invoiceService } from '../api/services';
import { formatCurrency, formatDate } from '../utils/formatters';

const mockRows = [
  { id: 'INV-001', vendor: 'Office Supplies Co', amount: 5000, dueDate: '2026-04-10', status: 'paid' },
  { id: 'INV-002', vendor: 'Cloud Hosting Inc', amount: 12500, dueDate: '2026-04-05', status: 'overdue' },
];

export default function InvoicesPage() {
  const [rows, setRows] = useState(mockRows);
  const [filters, setFilters] = useState({ status: 'ALL', keyword: '' });

  useEffect(() => {
    invoiceService.list()
      .then((response) => {
        const data = Array.isArray(response.data) ? response.data : [];
        if (data.length > 0) {
          const mapped = data.map((inv) => ({
            id: inv.invoice_number,
            vendor: inv.vendor,
            amount: inv.amount,
            dueDate: inv.due_date,
            status: inv.status,
            description: inv.description,
          }));
          setRows(mapped);
        }
      })
      .catch(() => {});
  }, []);

  const filteredRows = useMemo(() => rows.filter((row) => {
    const matchStatus = filters.status === 'ALL' || row.status === filters.status.toLowerCase();
    const matchKeyword = !filters.keyword ||
      `${row.id} ${row.vendor}`.toLowerCase().includes(filters.keyword.toLowerCase());
    return matchStatus && matchKeyword;
  }), [rows, filters]);

  return (
    <>
      <PageHeader title="Invoices" subtitle="Manage AP and AR invoices, approvals, and overdue items." />
      <FilterBar>
        <input
          placeholder="Search invoice or vendor"
          onChange={(e) => setFilters((p) => ({ ...p, keyword: e.target.value }))}
        />
        <select onChange={(e) => setFilters((p) => ({ ...p, status: e.target.value }))}>
          <option value="ALL">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
        </select>
      </FilterBar>
      <DataTable
        columns={[
          { key: 'id', label: 'Invoice No.', render: (_, row) => <Link to={`/invoices/${row.id}`}>{row.id}</Link> },
          { key: 'vendor', label: 'Vendor' },
          { key: 'amount', label: 'Amount', render: (value) => formatCurrency(value) },
          { key: 'dueDate', label: 'Due Date', render: (value) => formatDate(value) },
          { key: 'status', label: 'Status', render: (value) => <StatusBadge value={value} /> },
        ]}
        rows={filteredRows}
      />
    </>
  );
}