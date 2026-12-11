import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { HealthStatus } from '../types/schoolPcb';
import { getStatusLabel } from '../utils/evaluationEngine';

interface StatusIndicatorProps {
  status: HealthStatus;
  className?: string;
}

export function StatusIndicator({ status, className = '' }: StatusIndicatorProps) {
  if (status === 'optimal') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0 ${className}`}>
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{getStatusLabel(status)}</span>
      </span>
    );
  }

  if (status === 'waspada') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 whitespace-nowrap shrink-0 ${className}`}>
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{getStatusLabel(status)}</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium text-red-700 whitespace-nowrap shrink-0 ${className}`}>
      <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{getStatusLabel(status)}</span>
    </span>
  );
}
