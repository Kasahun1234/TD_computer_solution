import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { HandCoins } from "lucide-react";

export default function SalaryPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Salary and Payments</CardTitle>
                <CardDescription>View your salary details and request payments.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <div className="p-6 bg-muted rounded-full">
                    <HandCoins className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Salary Management Coming Soon</h3>
                <p className="mt-2 text-muted-foreground">This section will allow you to view your payment history and request salary payments.</p>
            </CardContent>
        </Card>
    );
}
