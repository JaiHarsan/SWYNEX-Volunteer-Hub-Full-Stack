import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';

const ReportManagementPage = () => {
  const { reports, updateReportStatus } = useData();
  const { showToast } = useToast();

  const handleStatusChange = (id, status) => {
    updateReportStatus(id, status);
    showToast(`Report marked as ${status}.`, 'info');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Report Management</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Review flagged events, organizations, or user reports.
        </p>
      </div>

      <div className="space-y-4">
        {reports.map((rep) => (
          <div
            key={rep.id}
            className="card-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-cream border border-warmborder px-2 py-0.5 text-xs font-semibold uppercase text-navy">
                  {rep.targetType}
                </span>
                <StatusBadge status={rep.status} />
                <span className="text-xs text-ink-muted">{rep.createdAt}</span>
              </div>
              <h2 className="text-base font-semibold text-navy">
                {rep.reason} — {rep.targetTitle}
              </h2>
              <p className="text-sm text-ink-secondary">{rep.description}</p>
              <p className="text-xs text-ink-muted">Reported by: {rep.reportedBy}</p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              {rep.status !== 'resolved' && (
                <button
                  type="button"
                  onClick={() => handleStatusChange(rep.id, 'resolved')}
                  className="btn-primary py-2 text-xs"
                >
                  Mark Resolved
                </button>
              )}
              {rep.status !== 'dismissed' && (
                <button
                  type="button"
                  onClick={() => handleStatusChange(rep.id, 'dismissed')}
                  className="btn-neutral py-2 text-xs"
                >
                  Dismiss
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportManagementPage;
