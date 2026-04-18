import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import { auditService } from '../api/services';
import { formatDate } from '../utils/formatters';

const mockRows = [
  { id: 'LOG-001', user: 'admin@apcompass.com', action: 'approve_invoice', target: 'invoice: INV-001', createdAt: '2026-04-03T09:00:00Z' },
  { id: 'LOG-002', user: 'emp2@apcompass.com', action: 'record_payment', target: 'payment: INV-001', createdAt: '2026-04-03T11:20:00Z' },
];

export default function AuditLogsPage() {
  const [rows, setRows] = useState(mockRows);

  useEffect(() => {
    auditService.list()
      .then((response) => {
        const data = response.data;
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((log) => ({
            id: log.log_id,  // use log_id, not _id
            user: log.user_id,
            action: log.action,
            target: log.resource_id
              ? `${log.resource_type}: ${log.resource_id}`
              : log.resource_type,
            createdAt: log.timestamp,
          }));
          setRows(mapped);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader title="Audit Logs" subtitle="Review critical actions for enterprise traceability." />
      <DataTable
        columns={[
          { key: 'id', label: 'Log ID' },
          { key: 'user', label: 'User' },
          { key: 'action', label: 'Action' },
          { key: 'target', label: 'Target Record' },
          { key: 'createdAt', label: 'Timestamp', render: (value) => formatDate(value) },
        ]}
        rows={rows}
      />
    </>
  );
}