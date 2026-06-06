'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { UploadCloud, X } from 'lucide-react';

import { AppLayout } from '@/components/layout/app-layout';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { ROUTES } from '@/config/constants';
import { parseXmlFiles } from '@/services';
import { useXmlParserStore } from '@/stores/xml-parser-store';
import type { XmlType } from '@/types';

export default function XmlParserUploadPage() {
  const router = useRouter();
  const setParsedData = useXmlParserStore((s) => s.setParsedData);

  const [xmlType, setXmlType] = useState<XmlType | ''>('');
  const [files, setFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFilesChange(incoming: FileList | null) {
    if (!incoming) return;
    const xmlFiles = Array.from(incoming).filter((f) => f.name.toLowerCase().endsWith('.xml'));
    setFiles((prev) => {
      const existingNames = new Set(prev.map((f) => f.name));
      const newFiles = xmlFiles.filter((f) => !existingNames.has(f.name));
      return [...prev, ...newFiles];
    });
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!xmlType) {
      toast.error('Selecione o tipo de XML antes de continuar.');
      return;
    }
    if (files.length === 0) {
      toast.error('Selecione ao menos um arquivo XML.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await parseXmlFiles(files, xmlType);
      setParsedData(response.data);
      router.push(ROUTES.XML_PARSER.RESULTS);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao processar os arquivos.';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AppLayout>
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <span className="text-muted-foreground text-sm">Leitor de Notas Fiscais</span>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Upload</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="mx-auto w-full max-w-lg space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Leitor de Notas Fiscais</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Faça upload de arquivos NFe ou NFSe para extrair e visualizar os dados.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium">Tipo de XML</label>
              <NativeSelect value={xmlType} onChange={(e) => setXmlType(e.target.value as XmlType)}>
                <NativeSelectOption value="" disabled>
                  Selecione o tipo...
                </NativeSelectOption>
                <NativeSelectOption value="nfe">NFe (Nota Fiscal Eletrônica)</NativeSelectOption>
                <NativeSelectOption value="nfse">
                  NFSe (Nota Fiscal de Serviço Eletrônica)
                </NativeSelectOption>
              </NativeSelect>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Arquivos XML</label>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="border-border bg-muted/40 hover:bg-muted flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-8 transition-colors"
              >
                <UploadCloud className="text-muted-foreground h-8 w-8" />
                <span className="text-muted-foreground text-sm">
                  Clique para selecionar arquivos <span className="font-medium">.xml</span>
                </span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".xml"
                className="hidden"
                onChange={(e) => handleFilesChange(e.target.files)}
              />
            </div>

            {files.length > 0 && (
              <ul className="space-y-1">
                {files.map((file, i) => (
                  <li
                    key={`${file.name}-${i}`}
                    className="bg-muted flex items-center justify-between rounded-md px-3 py-2 text-sm"
                  >
                    <span className="truncate">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(i)}
                      className="text-muted-foreground hover:text-foreground ml-2 shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Processando...' : 'Processar Arquivos'}
            </Button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
