import { getStatusBadgeClasses } from '../../utils/formatters';

const StatusBadge = ({ status }) => {
  const label = status ? status.replace('-', ' ') : 'unknown';
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${getStatusBadgeClasses(
        status
      )}`}
    >
      {label}
    </span>
  );
};

export default StatusBadge;
