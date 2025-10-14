'use client';

import React, { useContext } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Computer,
  LayoutDashboard,
  Users,
  Box,
  ClipboardList,
  BarChart2,
  CalendarCheck,
  CircleDollarSign,
  HandCoins,
  LogOut,
} from 'lucide-react';
import { UserContext, type UserContextType } from '@/app/dashboard/layout';

const adminNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/tasks', label: 'Tasks', icon: ClipboardList },
  { href: '/dashboard/employees', label: 'Employees', icon: Users },
  { href: '/dashboard/stock', label: 'Stock', icon: Box },
  { href: '/dashboard/attendance', label: 'Attendance', icon: CalendarCheck },
  { href: '/dashboard/reports', label: 'Reports', icon: BarChart2 },
];

const employeeNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/tasks', label: 'My Tasks', icon: ClipboardList },
  { href: '/dashboard/earnings', label: 'Earnings', icon: CircleDollarSign },
  { href: '/dashboard/salary', label: 'Salary', icon: HandCoins },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useContext(UserContext as React.Context<UserContextType>);
  const navItems = user?.role === 'admin' ? adminNavItems : employeeNavItems;

  const getQueryString = (href: string) => {
    if (user?.role === 'admin') {
      return `${href}?role=admin`;
    }
    return `${href}?userId=${user?.id}`;
  }

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Computer className="w-6 h-6 text-primary" />
          <h1 className="text-lg font-headline font-semibold">TD Solution</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={getQueryString(item.href)}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Logout">
              <Link href="/login">
                <LogOut />
                <span>Logout</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
