import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { dashboardService, invoiceService } from '../api/services';
import { formatCurrency, formatDate } from '../utils/formatters';

const defaultSummary = {
  totalInvoices: 0,
  paidInvoices: 0,
  overdueCount: 0,
  netCashflow: 0,
  pendingApprovals: [],
};

export default function DashboardPage() {
  const [summary, setSummary] = useState(defaultSummary);

  useEffect(() => {
    // Load summary stats
    dashboardService.summary()
      .then((response) => {
        const data = response.data;
        setSummary((prev) => ({
          ...prev,
          overdueCount: data.overdue_invoices ?? 0,
          totalInvoices: data.total_invoices ?? 0,
          paidInvoices: data.paid_invoices ?? 0,
        }));
      })
      .catch(() => {});

    // Load invoices — compute cashflow and pending table from same data
    invoiceService.list()
      .then((response) => {
        const data = Array.isArray(response.data) ? response.data : [];

        // Net cashflow = total paid amounts - total outstanding overdue amounts
        const totalPaid = data
          .filter((inv) => inv.status === 'paid')
          .reduce((sum, inv) => sum + inv.amount, 0);

        const totalOverdue = data
          .filter((inv) => inv.status === 'overdue')
          .reduce((sum, inv) => sum + inv.amount, 0);

        const netCashflow = totalPaid - totalOverdue;

        const pendingApprovals = data
          .filter((inv) => inv.status === 'pending' || inv.status === 'overdue')
          .map((inv) => ({
            id: inv.invoice_number,
            vendor: inv.vendor,
            dueDate: inv.due_date,
            status: inv.status,
            amount: inv.amount,
          }));

        setSummary((prev) => ({ ...prev, netCashflow, pendingApprovals }));
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Monitor AP, AR, cashflow, and pending approval queue." />
      <div className="stats-grid">
        <StatCard label="Total Invoices" value={summary.totalInvoices ?? 0} hint="All invoices" />
        <StatCard label="Paid Invoices" value={summary.paidInvoices ?? 0} hint="Completed" />
        <StatCard label="Net Cashflow" value={formatCurrency(summary.netCashflow)} hint="Paid minus overdue" />
        <StatCard label="Overdue Invoices" value={summary.overdueCount} hint="Needs action" />
      </div>
      <DataTable
        columns={[
          { key: 'id', label: 'Invoice No.' },
          { key: 'vendor', label: 'Vendor' },
          { key: 'dueDate', label: 'Due Date', render: (value) => formatDate(value) },
          { key: 'status', label: 'Status', render: (value) => <StatusBadge value={value} /> },
          { key: 'amount', label: 'Amount', render: (value) => formatCurrency(value) },
        ]}
        rows={summary.pendingApprovals}
        emptyText="No pending approvals."
      />
    </>
  );
}