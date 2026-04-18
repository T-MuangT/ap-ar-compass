export default function StatusBadge({ value }) {
  const safeValue = (value || 'unknown').toString().toLowerCase();
  return <span className={`badge badge-${safeValue}`}>{value || 'Unknown'}</span>;
}
