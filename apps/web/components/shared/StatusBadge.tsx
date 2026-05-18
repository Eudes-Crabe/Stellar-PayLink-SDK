import { clsx } from 'clsx';
import type { PaymentStatus } from '@stellar-paylink/sdk';

const statusConfig: Record<PaymentStatus, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'badge-pending' },
  completed: { label: 'Completed', className: 'badge-success' },
  failed: { label: 'Failed', className: 'badge-danger' },
  expired: { label: 'Expired', className: 'badge-warning' },
  cancelled: { label: 'Cancelled', className: 'badge-warning' },
};

interface StatusBadgeProps {
  status: PaymentStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span className={clsx(config.className, className)}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  );
}
