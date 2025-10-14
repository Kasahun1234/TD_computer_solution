import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { StatCard } from '@/components/dashboard/stat-card';
import { OverviewChart } from '@/components/dashboard/overview-chart';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { DollarSign, Users, ClipboardList, AlertTriangle } from 'lucide-react';
import { tasks } from '@/lib/placeholder-data';

export default function DashboardPage() {
  const totalIncome = tasks.filter(t => t.status === 'finished').reduce((sum, task) => sum + task.price, 0);
  const pendingTasks = tasks.filter(t => t.status === 'pending').length;
  const activeTasks = tasks.filter(t => t.status === 'approved').length;


  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={`ETB ${totalIncome.toLocaleString()}`}
          icon={DollarSign}
          description="Total from finished tasks"
        />
        <StatCard
          title="Active Tasks"
          value={`+${activeTasks}`}
          icon={ClipboardList}
          description="Tasks currently in progress"
        />
        <StatCard
          title="Pending Approvals"
          value={pendingTasks.toString()}
          icon={AlertTriangle}
          description="Tasks waiting for admin approval"
          isAlert
        />
         <StatCard
          title="Total Employees"
          value="+3"
          icon={Users}
          description="Active employees in the system"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4">
          <CardHeader>
            <CardTitle className='font-headline'>Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <OverviewChart />
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle className='font-headline'>Recent Activity</CardTitle>
            <CardDescription>
              A log of recent maintenance and sales activities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivity />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
