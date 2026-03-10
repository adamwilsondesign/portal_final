interface StatusBadgeProps {
  status: string;
  variant: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  size?: 'sm' | 'md';
}

const variantStyles: Record<StatusBadgeProps['variant'], string> = {
  success: 'bg-green-50 text-green-700 border-green-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  danger: 'bg-red-50 text-red-700 border-red-200',
  info: 'bg-blue-50 text-blue-700 border-blue-200',
  neutral: 'bg-gray-50 text-gray-600 border-gray-200',
};

const sizeStyles: Record<NonNullable<StatusBadgeProps['size']>, string> = {
  sm: 'text-[10px] px-1.5 py-0.5',
  md: 'text-xs px-2 py-0.5',
};

export default function StatusBadge({ status, variant, size = 'md' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-medium border rounded-full whitespace-nowrap leading-tight ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      {status}
    </span>
  );
}
