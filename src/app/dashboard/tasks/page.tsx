'use client';

import * as React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { TasksTable } from "@/components/tables/tasks-table";
import { tasks as initialTasks } from "@/lib/placeholder-data";
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AddTaskForm, type AddTaskFormValues } from '@/components/forms/add-task-form';
import type { Task } from '@/lib/placeholder-data';
import { UserContext, type UserContextType } from '@/app/dashboard/layout';
import useLocalStorage from '@/hooks/use-local-storage';

export default function TasksPage() {
    const { user } = React.useContext(UserContext as React.Context<UserContextType>);
    const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', initialTasks);
    const [isDialogOpen, setIsDialogOpen] = React.useState(false);
    const [hasMounted, setHasMounted] = React.useState(false);

    React.useEffect(() => {
        setHasMounted(true);
    }, []);


    // Only Habtamu (id: 3) and Tekletsadik (id: 2) can add tasks
    const canAddTask = user?.id === '2' || user?.id === '3';

    const handleFormSubmit = (values: AddTaskFormValues) => {
        if (!user) return;

        const newTask: Task = {
            id: `TASK-${Math.floor(Math.random() * 1000).toString().padStart(4, '0')}`,
            employeeId: user.id,
            workName: values.workName,
            price: values.price,
            customerName: values.customerName,
            customerPhone: values.customerPhone,
            usedMaterials: [],
            status: 'pending',
            commissionAmount: 0, // This will be calculated on approval
            date: new Date().toISOString(),
        };

        setTasks(prevTasks => [...prevTasks, newTask]);
        setIsDialogOpen(false);
    };

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline">Manage Tasks</CardTitle>
                        <CardDescription>View, approve, and manage all work tasks.</CardDescription>
                    </div>
                     {canAddTask && (
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Add New Task
                            </Button>
                        </DialogTrigger>
                    )}
                </CardHeader>
                <CardContent>
                    <TasksTable data={hasMounted ? tasks : []} />
                </CardContent>
            </Card>
             <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add New Task</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to create a new task. It will require admin approval.
                    </DialogDescription>
                </DialogHeader>
                <AddTaskForm onSubmit={handleFormSubmit} />
            </DialogContent>
        </Dialog>
    );
}
