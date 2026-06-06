'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Download, ArrowLeft } from 'lucide-react';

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
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ROUTES } from '@/config/constants';
import { exportToExcel } from '@/services';
import { useXmlParserStore } from '@/stores/xml-parser-store';

export default function XmlParserResultsPage() {
  const router = useRouter();
  const parsedData = useXmlParserStore((s) => s.parsedData);
  const clearData = useXmlParserStore((s) => s.clearData);

  const [isExporting, setIsExporting] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (hasMounted && !parsedData) {
      router.replace(ROUTES.XML_PARSER.UPLOAD);
    }
  }, [hasMounted, parsedData, router]);

  async function handleExport() {
    if (!parsedData) return;

    setIsExporting(true);
    try {
      const blob = await exportToExcel(parsedData);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      const timestamp = new Date()
        .toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })
        .replace(/[/:, ]/g, '')
        .replace('undefined', '');
      anchor.href = url;
      anchor.download = `relatorio_${timestamp}.xlsx`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao exportar.';
      toast.error(message);
    } finally {
      setIsExporting(false);
    }
  }

  function handleNewQuery() {
    clearData();
    router.push(ROUTES.XML_PARSER.UPLOAD);
  }

  if (!hasMounted || !parsedData) {
    return null;
  }

  const sheets = Object.entries(parsedData);
  const firstSheetKey = sheets[0]?.[0] ?? '';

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
                <BreadcrumbPage>Resultados</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="mx-auto w-full max-w-7xl space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Resultados</h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleNewQuery}>
                <ArrowLeft className="mr-1 h-4 w-4" />
                Nova consulta
              </Button>
              <Button size="sm" onClick={handleExport} disabled={isExporting}>
                <Download className="mr-1 h-4 w-4" />
                {isExporting ? 'Exportando...' : 'Exportar Excel'}
              </Button>
            </div>
          </div>

          <Card>
            <CardContent className="p-0 sm:p-6">
              <Tabs defaultValue={firstSheetKey} className="w-full">
                <TabsList className="mb-4">
                  {sheets.map(([sheetName, rows]) => (
                    <TabsTrigger
                      key={sheetName}
                      value={sheetName}
                      className="flex items-center gap-2"
                    >
                      {sheetName}
                      <Badge variant="secondary" className="px-1.5 py-0.5 text-xs font-normal">
                        {rows.length}
                      </Badge>
                    </TabsTrigger>
                  ))}
                </TabsList>

                {sheets.map(([sheetName, rows]) => {
                  const headers = rows.length > 0 ? Object.keys(rows[0]) : [];
                  return (
                    <TabsContent key={sheetName} value={sheetName}>
                      {rows.length === 0 ? (
                        <p className="text-muted-foreground py-8 text-center text-sm italic">
                          Nenhum dado nesta aba.
                        </p>
                      ) : (
                        <div className="scrollbar-visible relative max-h-[600px] overflow-auto rounded-md border">
                          <Table>
                            <TableHeader className="sticky top-0 z-10 bg-background shadow-sm">
                              <TableRow>
                                {headers.map((h) => (
                                  <TableHead key={h}>{h}</TableHead>
                                ))}
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {rows.map((row, rowIndex) => (
                                <TableRow key={rowIndex} className="even:bg-muted/20">
                                  {headers.map((h) => (
                                    <TableCell key={h} className="whitespace-nowrap">
                                      {row[h] ?? '—'}
                                    </TableCell>
                                  ))}
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      )}
                    </TabsContent>
                  );
                })}
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
