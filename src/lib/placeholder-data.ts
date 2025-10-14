import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type User = {
  id: string;
  name: string;
  role: 'admin' | 'employee';
  branch: string;
  salary: number;
  commissionPercent: number;
  totalEarn: number;
  paidSalary: number;
  avatar: ImagePlaceholder;
};

export type Task = {
  id: string;
  employeeId: string;
  workName: string;
  price: number;
  customerName: string;
  customerPhone: string;
  usedMaterials: { name: string; quantity: number }[];
  status: 'pending' | 'approved' | 'finished';
  commissionAmount: number;
  date: string;
};

export type StockItem = {
    id: string;
    itemName: string;
    quantity: number;
    unitPrice: number;
    status: 'in' | 'out';
    lastUpdated: string;
};

export type RecentActivity = {
    user: Pick<User, 'name' | 'avatar'>;
    action: string;
    amount: string;
}

export const users: User[] = [
  {
    id: '1',
    name: 'Admin Manager',
    role: 'admin',
    branch: 'Head Office',
    salary: 0,
    commissionPercent: 0,
    totalEarn: 0,
    paidSalary: 0,
    avatar: PlaceHolderImages.find(img => img.id === 'user1')!
  },
  {
    id: '2',
    name: 'Tekletsadik Dawit',
    role: 'employee',
    branch: 'Maintenance',
    salary: 0,
    commissionPercent: 10,
    totalEarn: 0,
    paidSalary: 0,
    avatar: PlaceHolderImages.find(img => img.id === 'user2')!
  },
  {
    id: '3',
    name: 'Habtamu',
    role: 'employee',
    branch: 'Sales',
    salary: 0,
    commissionPercent: 8,
    totalEarn: 0,
    paidSalary: 0,
    avatar: PlaceHolderImages.find(img => img.id === 'user3')!
  },
  {
    id: '4',
    name: 'Abebe Mesfin',
    role: 'employee',
    branch: 'Maintenance',
    salary: 0,
    commissionPercent: 10,
    totalEarn: 0,
    paidSalary: 0,
    avatar: PlaceHolderImages.find(img => img.id === 'user4')!
  }
];

export const tasks: Task[] = [];

export const stockItems: StockItem[] = [];

export const recentActivities: RecentActivity[] = [];
