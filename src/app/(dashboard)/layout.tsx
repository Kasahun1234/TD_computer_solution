'use client';

import * as React from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { useSearchParams } from 'next/navigation';
import { users } from '@/lib/placeholder-data';
import type { User } from '@/lib/placeholder-data';

export interface UserContextType {
  user: User | null;
}

export const UserContext = React.createContext<UserContextType | null>(null);

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'employee';

  const user = React.useMemo(() => {
    if (role === 'admin') {
      return users.find((u) => u.role === 'admin');
    }
    // For demo, just pick the first employee
    return users.find((u) => u.role === 'employee');
  }, [role]);

  return (
    <UserContext.Provider value={{ user: user || null }}>
      <SidebarProvider>
        <Sidebar>
          <AppSidebar />
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="min-h-[calc(100vh-4rem)] p-4 md:p-8">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </UserContext.Provider>
  );
}
