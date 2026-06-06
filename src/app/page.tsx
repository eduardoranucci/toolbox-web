import { Wrench, Sparkles, PlusCircle } from 'lucide-react';
import { AppLayout } from '@/components/layout/app-layout';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <AppLayout>
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Tela Inicial</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="mx-auto w-full max-w-4xl space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Bem-vindo ao Toolbox</h1>
            <p className="text-muted-foreground mt-2">Sua caixa de ferramentas essenciais.</p>
          </div>

          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div className="bg-primary/10 text-primary flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl">
                  <Wrench className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">O que é este projeto?</h2>
                  {/* prettier-ignore */}
                  <p className="text-muted-foreground leading-relaxed">
                    O <strong>Toolbox</strong>{' '} foi projetado para ser a sua &quot;caixa de
                    ferramentas&quot; para tarefas do dia a dia. A ideia é centralizar diversas
                    utilidades e conversores em um único lugar, com uma interface rápida, segura e
                    moderna.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-yellow-500" />
                  Ferramentas Disponíveis
                </CardTitle>
                <CardDescription>O que você já pode usar agora</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <div className="bg-primary/30 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" />
                    <div>
                      <strong>Leitor de Notas Fiscais:</strong>
                      <span className="text-muted-foreground ml-1">
                        Extração e tabulação em Excel de dados de arquivos NFe e NFSe.
                      </span>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <PlusCircle className="h-5 w-5 text-emerald-500" />
                  Novidades em Breve
                </CardTitle>
                <CardDescription>O projeto está em expansão</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Ao longo do tempo, novas ferramentas serão adicionadas aqui para automatizar mais
                  processos, formatar textos, converter arquivos e facilitar a manipulação de dados
                  diários. Fique de olho!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
