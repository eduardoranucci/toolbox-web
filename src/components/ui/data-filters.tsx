import { useState } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NativeSelect } from '@/components/ui/native-select';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { FilterFieldDef, FilterItem, FilterOperator } from '@/types/table';

interface DataFiltersProps {
  fields: FilterFieldDef[];
  filters: FilterItem[];
  onApply: (filters: FilterItem[]) => void;
  onClear: () => void;
}

type DraftValues = Record<string, string | boolean | undefined>;

function defaultOperator(field: FilterFieldDef): FilterOperator {
  if (field.operator) return field.operator;
  switch (field.type) {
    case 'text':
      return 'like';
    case 'boolean':
      return 'eq';
    case 'select':
      return 'eq';
    case 'number':
      return 'eq';
    case 'date':
      return 'eq';
    case 'date_range':
      return 'gte';
    default:
      return 'eq';
  }
}

function draftFromFilters(fields: FilterFieldDef[], filters: FilterItem[]): DraftValues {
  const draft: DraftValues = {};
  for (const f of filters) {
    if (f.operator === 'gte') {
      draft[`${f.field}__from`] = String(f.value ?? '');
      continue;
    }
    if (f.operator === 'lte') {
      draft[`${f.field}__to`] = String(f.value ?? '');
      continue;
    }
    const def = fields.find((d) => d.field === f.field);
    if (!def) continue;
    if (def.type === 'boolean') {
      draft[f.field] = f.value as boolean;
    } else {
      draft[f.field] = String(f.value ?? '');
    }
  }
  return draft;
}

function draftToFilters(fields: FilterFieldDef[], draft: DraftValues): FilterItem[] {
  const items: FilterItem[] = [];
  for (const def of fields) {
    if (def.type === 'date_range') {
      const from = draft[`${def.field}__from`] as string | undefined;
      const to = draft[`${def.field}__to`] as string | undefined;
      if (from) items.push({ field: def.field, operator: 'gte', value: from });
      if (to) items.push({ field: def.field, operator: 'lte', value: to });
      continue;
    }
    const raw = draft[def.field];
    if (raw === undefined || raw === '') continue;
    if (def.type === 'boolean') {
      items.push({ field: def.field, operator: 'eq', value: raw as boolean });
    } else if (def.type === 'number') {
      const n = Number(raw);
      if (isNaN(n)) continue;
      items.push({ field: def.field, operator: defaultOperator(def), value: n });
    } else {
      items.push({ field: def.field, operator: defaultOperator(def), value: raw as string });
    }
  }
  return items;
}

export function DataFilters({ fields, filters, onApply, onClear }: DataFiltersProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DraftValues>(() => draftFromFilters(fields, filters));

  const activeCount = fields.filter((def) => {
    if (def.type === 'date_range') {
      return filters.some((f) => f.field === def.field);
    }
    return filters.some((f) => f.field === def.field);
  }).length;

  const handleOpen = (v: boolean) => {
    if (v) setDraft(draftFromFilters(fields, filters));
    setOpen(v);
  };

  const set = (field: string, value: string | boolean | undefined) =>
    setDraft((prev) => ({ ...prev, [field]: value }));

  const handleApply = () => {
    onApply(draftToFilters(fields, draft));
    setOpen(false);
  };

  const handleClear = () => {
    setDraft({});
    onClear();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="relative">
          <SlidersHorizontal className="mr-2 h-4 w-4" />
          Filtros
          {activeCount > 0 && (
            <Badge
              variant="default"
              className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {activeCount}
            </Badge>
          )}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[560px] flex flex-col max-h-[90vh] overflow-visible">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            Filtros
          </DialogTitle>
          <DialogDescription>Aplique filtros para refinar os resultados</DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto py-4 px-1">
          <div className="grid grid-cols-2 gap-4">
            {fields.map((field) => (
              <div key={field.field} className={`space-y-2 ${field.colSpan ?? 'col-span-2'}`}>
                <Label htmlFor={`filter-${field.field}`}>{field.label}</Label>

                {field.type === 'text' && (
                  <Input
                    id={`filter-${field.field}`}
                    placeholder={field.placeholder ?? `Buscar ${field.label.toLowerCase()}...`}
                    value={(draft[field.field] as string) ?? ''}
                    onChange={(e) => set(field.field, e.target.value)}
                  />
                )}

                {field.type === 'date_range' && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">De</Label>
                      <Input
                        type="date"
                        value={(draft[`${field.field}__from`] as string) ?? ''}
                        onChange={(e) => set(`${field.field}__from`, e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">Até</Label>
                      <Input
                        type="date"
                        value={(draft[`${field.field}__to`] as string) ?? ''}
                        onChange={(e) => set(`${field.field}__to`, e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {field.type === 'number' && (
                  <Input
                    id={`filter-${field.field}`}
                    type="number"
                    placeholder={field.placeholder ?? '0'}
                    value={(draft[field.field] as string) ?? ''}
                    onChange={(e) => set(field.field, e.target.value)}
                  />
                )}

                {field.type === 'date' && (
                  <Input
                    id={`filter-${field.field}`}
                    type="date"
                    value={(draft[field.field] as string) ?? ''}
                    onChange={(e) => set(field.field, e.target.value)}
                  />
                )}

                {field.type === 'select' && (
                  <NativeSelect
                    id={`filter-${field.field}`}
                    wrapperClassName="w-full"
                    value={(draft[field.field] as string) ?? ''}
                    onChange={(e) => set(field.field, e.target.value)}
                    className="w-full"
                  >
                    <option value="">Todos</option>
                    {field.options?.map((opt) => (
                      <option key={String(opt.value)} value={String(opt.value)}>
                        {opt.label}
                      </option>
                    ))}
                  </NativeSelect>
                )}

                {field.type === 'boolean' && (
                  <NativeSelect
                    id={`filter-${field.field}`}
                    wrapperClassName="w-full"
                    value={
                      draft[field.field] === undefined
                        ? ''
                        : draft[field.field] === true
                          ? 'true'
                          : 'false'
                    }
                    onChange={(e) => {
                      if (e.target.value === '') set(field.field, undefined);
                      else set(field.field, e.target.value === 'true');
                    }}
                    className="w-full"
                  >
                    <option value="">Todos</option>
                    {field.options?.map((opt) => (
                      <option key={String(opt.value)} value={String(opt.value)}>
                        {opt.label}
                      </option>
                    )) ?? (
                      <>
                        <option value="true">Sim</option>
                        <option value="false">Não</option>
                      </>
                    )}
                  </NativeSelect>
                )}
              </div>
            ))}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" className="flex-1" onClick={handleClear}>
            <X className="mr-2 h-4 w-4" />
            Limpar
          </Button>
          <Button className="flex-1" onClick={handleApply}>
            <Search className="mr-2 h-4 w-4" />
            Aplicar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
