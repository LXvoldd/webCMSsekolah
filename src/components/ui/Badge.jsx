import { getStatusBadge } from '../../lib/utils';

export default function Badge({ status, children }) {
  const colorClass = getStatusBadge(status);
  
  return (
    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${colorClass}`}>
      {children || status}
    </span>
  );
}