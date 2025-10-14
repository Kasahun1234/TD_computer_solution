import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CircleDollarSign } from "lucide-react";

export default function EarningsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">My Earnings</CardTitle>
                <CardDescription>View your commissions and earnings over time.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <div className="p-6 bg-muted rounded-full">
                    <CircleDollarSign className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Earnings Dashboard Coming Soon</h3>
                <p className="mt-2 text-muted-foreground">You will be able to track your daily, weekly, and monthly earnings here.</p>
            </CardContent>
        </Card>
    );
}
