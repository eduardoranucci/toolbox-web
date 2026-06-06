export type XmlType = 'nfe' | 'nfse';

export interface ParseResponse {
  data: Record<string, Record<string, string | null>[]>;
}

export interface ExportRequest {
  data: Record<string, Record<string, string | null>[]>;
}
