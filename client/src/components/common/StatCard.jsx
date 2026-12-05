const StatCard = ({ title, value, subtitle, icon: Icon, accent = 'brand' }) => {
  const iconBg =
    accent === 'amber'
      ? 'bg-amberbrand-soft text-warning'
      : accent === 'sky'
        ? 'bg-navy-soft text-navy'
        : 'bg-coral-soft text-coral';

  return (
    <div className="rounded-2xl border border-warmborder bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-ink-secondary">{title}</p>
          <p className="mt-2 text-2xl font-bold text-navy">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-ink-muted">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
