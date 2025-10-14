import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { EmployeesTable } from "@/components/tables/employees-table";
import { users } from "@/lib/placeholder-data";

export default function EmployeesPage() {
    // Filter out the admin user for this view
    const employees = users.filter(user => user.role === 'employee');

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Manage Employees</CardTitle>
                <CardDescription>View and manage all employees in the system.</CardDescription>
            </CardHeader>
            <CardContent>
                <EmployeesTable data={employees} />
            </CardContent>
        </Card>
    );
}
