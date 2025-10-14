import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { TasksTable } from "@/components/tables/tasks-table";
import { tasks } from "@/lib/placeholder-data";

export default function TasksPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Manage Tasks</CardTitle>
                <CardDescription>View, approve, and manage all work tasks.</CardDescription>
            </CardHeader>
            <CardContent>
                <TasksTable data={tasks} />
            </CardContent>
        </Card>
    );
}
