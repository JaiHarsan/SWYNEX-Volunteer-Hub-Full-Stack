export const formatDate = (isoString) => {
  if (!isoString) return 'TBD';
  const date = new Date(isoString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const formatTimeRange = (startIso, endIso) => {
  if (!startIso) return '';
  const start = new Date(startIso);
  const startTime = start.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
  if (!endIso) return startTime;
  const end = new Date(endIso);
  const endTime = end.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${startTime} – ${endTime}`;
};

export const getStatusBadgeClasses = (status) => {
  const styles = {
    approved: 'bg-success-bg text-success border-success/25',
    verified: 'bg-success-bg text-success border-success/25',
    attended: 'bg-success-bg text-success border-success/25',
    resolved: 'bg-success-bg text-success border-success/25',
    active: 'bg-success-bg text-success border-success/25',
    published: 'bg-navy-soft text-navy border-navy/20',
    completed: 'bg-navy-soft text-navy border-navy/20',
    pending: 'bg-amberbrand-soft text-warning border-amberbrand/40',
    'under-review': 'bg-amberbrand-soft text-warning border-amberbrand/40',
    open: 'bg-amberbrand-soft text-warning border-amberbrand/40',
    draft: 'bg-cream text-ink-secondary border-warmborder',
    'not-marked': 'bg-cream text-ink-secondary border-warmborder',
    dismissed: 'bg-sand text-ink-secondary border-warmborder',
    cancelled: 'bg-sand text-ink-secondary border-warmborder',
    rejected: 'bg-danger-bg text-danger border-danger/25',
    suspended: 'bg-danger-bg text-danger border-danger/25',
    absent: 'bg-danger-bg text-danger border-danger/25',
  };
  return styles[status] || 'bg-cream text-ink-secondary border-warmborder';
};
