import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CalendarCheck } from "lucide-react";

export default function AttendancePage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Employee Attendance</CardTitle>
                <CardDescription>Track and manage employee attendance records.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <div className="p-6 bg-muted rounded-full">
                    <CalendarCheck className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Attendance Tracking Coming Soon</h3>
                <p className="mt-2 text-muted-foreground">This section will allow you to manage daily attendance for all employees.</p>
            </CardContent>
        </Card>
    );
}
