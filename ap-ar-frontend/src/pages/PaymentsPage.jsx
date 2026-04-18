import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import { paymentService } from '../api/services';
import { formatCurrency, formatDate } from '../utils/formatters';

const mockRows = [
  { id: 'PAY-9001', invoiceId: 'INV-001', amount: 5000, paidAt: '2026-04-03', method: 'bank_transfer' },
];

export default function PaymentsPage() {
  const [rows, setRows] = useState(mockRows);

  useEffect(() => {
    paymentService.list()
      .then((response) => {
        const data = Array.isArray(response.data) ? response.data : [];
        if (data.length > 0) {
          const mapped = data.map((pay) => ({
            id: pay._id || pay.id,
            invoiceId: pay.invoice_id,
            amount: pay.amount,
            paidAt: pay.paid_at,
            method: pay.method ?? '—',
          }));
          setRows(mapped);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader title="Payments" subtitle="Track outgoing and incoming payments across all invoices." />
      <DataTable
        columns={[
          { key: 'id', label: 'Payment ID' },
          { key: 'invoiceId', label: 'Invoice ID' },
          { key: 'method', label: 'Method' },
          { key: 'paidAt', label: 'Payment Date', render: (value) => formatDate(value) },
          { key: 'amount', label: 'Amount', render: (value) => formatCurrency(value) },
        ]}
        rows={rows}
      />
    </>
  );
}