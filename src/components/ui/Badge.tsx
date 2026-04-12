import { ReactNode } from 'react';
import type { DocumentStatus, Verdict } from '../../types';
import { useTranslation } from 'react-i18next';

interface BadgeProps {
  children: ReactNode;
  variant?: 'safe' | 'warning' | 'danger' | 'info' | 'success' | 'pending';
  className?: string;
}

export const Badge = ({ children, variant = 'info', className = '' }: BadgeProps) => {
  const variantClasses = {
    safe: 'bg-green-100 text-green-700 border-green-300',
    success: 'bg-green-100 text-green-700 border-green-300',
    warning: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    danger: 'bg-red-100 text-red-700 border-red-300',
    info: 'bg-blue-100 text-blue-700 border-blue-300',
    pending: 'bg-gray-100 text-gray-700 border-gray-300',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
};

export const StatusBadge = ({ status }: { status: string }) => {
  const { t } = useTranslation();

  const statusMap: Record<string, { variant: BadgeProps['variant']; label: string }> = {
    uploaded: { variant: 'pending', label: t('dashboard.status.uploaded') },
    ocr_pending: { variant: 'info', label: t('dashboard.status.ocr_pending') },
    ocr_done: { variant: 'info', label: t('dashboard.status.ocr_done') },
    ai_processing: { variant: 'warning', label: t('dashboard.status.ai_processing') },
    ai_done: { variant: 'success', label: t('dashboard.status.ai_done') },
    failed: { variant: 'danger', label: t('dashboard.status.failed') },
  };

  const config = statusMap[status] || {
    variant: 'info',
    label: 'Unknown'
  };

  return <Badge variant={config.variant}>{config.label}</Badge>;
};

export const VerdictBadge = ({ verdict }: { verdict: Verdict }) => {
  const verdictConfig: Record<Verdict, { variant: BadgeProps['variant']; icon: string }> = {
    Safe: { variant: 'safe', icon: '✓' },
    'Medium Risk': { variant: 'warning', icon: '⚠' },
    Unsafe: { variant: 'danger', icon: '✕' },
  };

  const config = verdictConfig[verdict];

  return (
    <Badge variant={config.variant}>
      <span className="mr-1 font-semibold">{config.icon}</span>
      {verdict}
    </Badge>
  );
};
