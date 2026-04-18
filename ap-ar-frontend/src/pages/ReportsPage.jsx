import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { dashboardService, invoiceService } from '../api/services';

export default function ReportsPage() {
  const [stats, setStats] = useState({
    total: 0,
    paid: 0,
    overdue: 0,
    pending: 0,
  });

  useEffect(() => {
    dashboardService.summary()
      .then((response) => {
        const d = response.data;
        setStats({
          total: d.total_invoices ?? 0,
          paid: d.paid_invoices ?? 0,
          overdue: d.overdue_invoices ?? 0,
          pending: (d.total_invoices ?? 0) - (d.paid_invoices ?? 0) - (d.overdue_invoices ?? 0),
        });
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader title="Reports" subtitle="Financial summary blocks for invoice status and aging." />
      <div className="stats-grid">
        <StatCard label="Total Invoices" value={stats.total} hint="All time" />
        <StatCard label="Paid" value={stats.paid} hint="Completed invoices" />
        <StatCard label="Overdue" value={stats.overdue} hint="Critical attention" />
        <StatCard label="Pending" value={stats.pending} hint="Awaiting payment" />
      </div>
      <div className="card placeholder-card">
        <h3>Report Widgets</h3>
        <p>Use this page to add charts, export buttons, filters, and report cards based on your backend endpoints.</p>
      </div>
    </>
  );
}