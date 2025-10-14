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
import { useRouter } from 'next/navigation';

export interface UserContextType {
  user: User | null;
}

export const UserContext = React.createContext<UserContextType | null>(null);

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = searchParams.get('role');
  const userId = searchParams.get('userId');

  const user = React.useMemo(() => {
    if (role === 'admin') {
      return users.find((u) => u.role === 'admin');
    }
    if (userId) {
      return users.find((u) => u.id === userId && u.role === 'employee');
    }
    return null;
  }, [role, userId]);

  React.useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);


  if (!user) {
    return null; // or a loading spinner
  }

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
