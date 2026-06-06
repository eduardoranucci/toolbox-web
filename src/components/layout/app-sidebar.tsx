'use client';

import * as React from 'react';
import { FileCode2, Home } from 'lucide-react';
import { NavMain } from '@/components/layout/nav-main';
import { NavUser } from '@/components/layout/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarRail } from '@/components/ui/sidebar';
import { ROUTES } from '@/config/constants';

const navItems = [
  {
    title: 'Tela Inicial',
    url: ROUTES.HOME,
    icon: Home,
  },
  {
    title: 'Leitor de Notas Fiscais',
    url: ROUTES.XML_PARSER.UPLOAD,
    icon: FileCode2,
    activePrefix: '/xml-parser',
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
