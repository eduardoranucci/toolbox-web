import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { TableHead } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { SortItem, SortDirection } from '@/types/table';

interface SortableHeadProps {
  field: string;
  label: string;
  sort: SortItem[];
  onSort: (field: string, direction: SortDirection) => void;
  className?: string;
}

export function SortableHead({ field, label, sort, onSort, className }: SortableHeadProps) {
  const current = sort.find((s) => s.field === field);

  const handleClick = () => {
    if (!current) {
      onSort(field, 'asc');
    } else if (current.direction === 'asc') {
      onSort(field, 'desc');
    } else {
      onSort(field, null);
    }
  };

  return (
    <TableHead
      className={cn('cursor-pointer select-none whitespace-nowrap', className)}
      onClick={handleClick}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {!current && <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground/60" />}
        {current?.direction === 'asc' && <ChevronUp className="h-3.5 w-3.5 text-foreground" />}
        {current?.direction === 'desc' && <ChevronDown className="h-3.5 w-3.5 text-foreground" />}
      </span>
    </TableHead>
  );
}
