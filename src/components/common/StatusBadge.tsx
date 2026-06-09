type StatusBadgeProps = {
  label: string;
};

export function StatusBadge({ label }: StatusBadgeProps) {
  return (
    <span className="inline-flex min-h-7 items-center rounded-[4px] border border-cloud bg-white px-3 text-xs font-medium text-graphite">
      {label}
    </span>
  );
}
