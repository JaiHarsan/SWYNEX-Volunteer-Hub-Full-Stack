const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="rounded-2xl border border-dashed border-warmborder bg-white p-8 text-center shadow-sm">
      {Icon && (
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cream text-navy">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      )}
      <h3 className="mt-3 text-base font-semibold text-navy">{title}</h3>
      <p className="mt-1 text-sm text-ink-secondary max-w-md mx-auto">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;
