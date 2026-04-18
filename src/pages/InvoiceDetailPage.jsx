import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { invoiceService } from '../api/services';
import { formatCurrency, formatDate } from '../utils/formatters';

const mockInvoice = {
  id: 'INV-001',
  vendor: 'Office Supplies Co',
  amount: 5000,
  dueDate: '2026-04-10',
  createdAt: '2026-04-01',
  status: 'pending',
  description: 'Q1 office supplies order',
  payments: [],
};

export default function InvoiceDetailPage() {
  const { invoiceId } = useParams();
  const [invoice, setInvoice] = useState(mockInvoice);
  const [message, setMessage] = useState('');

  useEffect(() => {
    invoiceService.detail(invoiceId)
      .then((response) => {
        const data = response.data;
        if (data) {
          setInvoice({
            id: data.invoice_number,
            vendor: data.vendor,
            amount: data.amount,
            dueDate: data.due_date,
            createdAt: data.created_at,
            status: data.status,
            description: data.description ?? '—',
            payments: [],
          });
        }
      })
      .catch(() => setInvoice({ ...mockInvoice, id: invoiceId }));
  }, [invoiceId]);

  const handleApprove = async () => {
    try {
      await invoiceService.approve(invoiceId);
      setInvoice((prev) => ({ ...prev, status: 'approved' }));
      setMessage('Invoice approved successfully.');
    } catch {
      setMessage('Failed to approve invoice.');
    }
  };

  return (
    <>
      <PageHeader
        title={`Invoice ${invoice.id}`}
        subtitle="Inspect invoice details, approval status, and payment history."
        actions={<button onClick={handleApprove}>Approve Invoice</button>}
      />
      {message && <div className="info-box">{message}</div>}
      <div className="detail-grid">
        <article className="card detail-card">
          <h3>Invoice Summary</h3>
          <p><strong>Vendor:</strong> {invoice.vendor}</p>
          <p><strong>Amount:</strong> {formatCurrency(invoice.amount)}</p>
          <p><strong>Created:</strong> {formatDate(invoice.createdAt)}</p>
          <p><strong>Due Date:</strong> {formatDate(invoice.dueDate)}</p>
          <p><strong>Status:</strong> <StatusBadge value={invoice.status} /></p>
          <p><strong>Note:</strong> {invoice.description}</p>
        </article>
        <article className="card detail-card">
          <h3>Payment History</h3>
          {invoice.payments.length === 0
            ? <p>No payments recorded yet.</p>
            : invoice.payments.map((payment) => (
              <div key={payment.id} className="payment-item">
                <strong>{payment.id}</strong>
                <span>{formatDate(payment.paidAt)}</span>
                <span>{payment.method}</span>
                <span>{formatCurrency(payment.amount)}</span>
              </div>
            ))}
        </article>
      </div>
    </>
  );
}