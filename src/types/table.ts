export type FilterOperator =
  | 'eq'
  | 'neq'
  | 'like'
  | 'gt'
  | 'gte'
  | 'lt'
  | 'lte'
  | 'in'
  | 'is_null'
  | 'is_not_null';

export type SortDirection = 'asc' | 'desc' | null;

export interface FilterItem {
  field: string;
  operator: FilterOperator;
  value: string | number | boolean | null;
}

export interface SortItem {
  field: string;
  direction: SortDirection;
}

export interface ListPayload {
  per_page?: number;
  page?: number;
  filters?: FilterItem[];
  sort?: SortItem[];
}

export type FilterFieldType = 'text' | 'number' | 'boolean' | 'select' | 'date' | 'date_range';

export interface SelectOption {
  label: string;
  value: string | number | boolean;
}

export interface FilterFieldDef {
  field: string;
  label: string;
  type: FilterFieldType;
  operator?: FilterOperator;
  options?: SelectOption[];
  colSpan?: 'col-span-1' | 'col-span-2' | 'col-span-3' | 'col-span-4';
  placeholder?: string;
}
