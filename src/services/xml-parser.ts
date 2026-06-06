import { API_CONFIG } from '@/config/constants';
import type { ExportRequest, ParseResponse, XmlType } from '@/types';

export async function parseXmlFiles(files: File[], xmlType: XmlType): Promise<ParseResponse> {
  const formData = new FormData();
  formData.append('xml_type', xmlType);
  files.forEach((file) => formData.append('xml_files', file));

  const response = await fetch(`${API_CONFIG.BASE_URL}/api/xml-parser/parse`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Erro desconhecido.' }));
    throw new Error(error.detail ?? 'Falha ao processar os arquivos XML.');
  }

  return response.json() as Promise<ParseResponse>;
}

export async function exportToExcel(data: ExportRequest['data']): Promise<Blob> {
  const body: ExportRequest = { data };

  const response = await fetch(`${API_CONFIG.BASE_URL}/api/xml-parser/export`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Erro desconhecido.' }));
    throw new Error(error.detail ?? 'Falha ao exportar o arquivo Excel.');
  }

  return response.blob();
}
