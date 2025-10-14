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
    salary: 15000,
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
    salary: 8000,
    commissionPercent: 10,
    totalEarn: 1250,
    paidSalary: 7500,
    avatar: PlaceHolderImages.find(img => img.id === 'user2')!
  },
  {
    id: '3',
    name: 'Habtamu',
    role: 'employee',
    branch: 'Maintenance',
    salary: 7500,
    commissionPercent: 10,
    totalEarn: 980,
    paidSalary: 7000,
    avatar: PlaceHolderImages.find(img => img.id === 'user3')!
  },
  {
    id: '4',
    name: 'Abebe Mesfin',
    role: 'employee',
    branch: 'Movie & Copy',
    salary: 6000,
    commissionPercent: 5,
    totalEarn: 1500,
    paidSalary: 5500,
    avatar: PlaceHolderImages.find(img => img.id === 'user4')!
  },
];

export const tasks: Task[] = [
    {
        id: 'TASK-8782',
        employeeId: '2',
        workName: 'Laptop Screen Replacement',
        price: 1500,
        customerName: 'John Doe',
        customerPhone: '0911223344',
        usedMaterials: [{name: '15.6" LED Screen', quantity: 1}],
        status: 'finished',
        commissionAmount: 150,
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'TASK-7878',
        employeeId: '3',
        workName: 'OS Installation & Formatting',
        price: 500,
        customerName: 'Jane Smith',
        customerPhone: '0922334455',
        usedMaterials: [],
        status: 'approved',
        commissionAmount: 50,
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'TASK-4567',
        employeeId: '2',
        workName: 'Data Recovery',
        price: 2500,
        customerName: 'Peter Jones',
        customerPhone: '0933445566',
        usedMaterials: [{ name: 'External HDD Case', quantity: 1}],
        status: 'pending',
        commissionAmount: 0,
        date: new Date().toISOString(),
    },
    {
        id: 'TASK-1234',
        employeeId: '4',
        workName: 'Daily Movie Sales',
        price: 3200,
        customerName: 'N/A',
        customerPhone: 'N/A',
        usedMaterials: [],
        status: 'approved',
        commissionAmount: 160,
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'TASK-5678',
        employeeId: '3',
        workName: 'Printer Maintenance',
        price: 800,
        customerName: 'Sara Williams',
        customerPhone: '0944556677',
        usedMaterials: [{ name: 'Ink Cartridge', quantity: 1 }],
        status: 'finished',
        commissionAmount: 80,
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
];

export const stockItems: StockItem[] = [
    {
        id: 'STK-001',
        itemName: '15.6" LED Screen',
        quantity: 15,
        unitPrice: 1200,
        status: 'in',
        lastUpdated: new Date().toISOString(),
    },
    {
        id: 'STK-002',
        itemName: '256GB NVMe SSD',
        quantity: 25,
        unitPrice: 1800,
        status: 'in',
        lastUpdated: new Date().toISOString(),
    },
    {
        id: 'STK-003',
        itemName: '8GB DDR4 RAM',
        quantity: 30,
        unitPrice: 1500,
        status: 'in',
        lastUpdated: new Date().toISOString(),
    },
    {
        id: 'STK-004',
        itemName: 'Ink Cartridge',
        quantity: 8,
        unitPrice: 600,
        status: 'out',
        lastUpdated: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'STK-005',
        itemName: 'External HDD Case',
        quantity: 12,
        unitPrice: 450,
        status: 'in',
        lastUpdated: new Date().toISOString(),
    }
];


export const recentActivities: RecentActivity[] = [
    {
        user: users.find(u => u.name === 'Tekletsadik Dawit')!,
        action: 'Finished Task',
        amount: '+1,500 ETB'
    },
    {
        user: users.find(u => u.name === 'Abebe Mesfin')!,
        action: 'Daily Sales',
        amount: '+3,200 ETB'
    },
    {
        user: users.find(u => u.name === 'Habtamu')!,
        action: 'Approved Task',
        amount: '+500 ETB'
    },
    {
        user: users.find(u => u.name === 'Tekletsadik Dawit')!,
        action: 'Pending Task',
        amount: '2,500 ETB'
    },
     {
        user: users.find(u => u.name === 'Habtamu')!,
        action: 'Finished Task',
        amount: '+800 ETB'
    },
]
