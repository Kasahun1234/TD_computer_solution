import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function ReportsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Company Reports</CardTitle>
                <CardDescription>Generate and view sales, maintenance, and financial reports.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center min-h-[400px] text-center">
                 <div className="p-6 bg-muted rounded-full">
                    <FileText className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Reporting Feature Coming Soon</h3>
                <p className="mt-2 text-muted-foreground">Detailed reports and data visualizations will be available here.</p>
            </CardContent>
        </Card>
    );
}
