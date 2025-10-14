import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { StockTable } from "@/components/tables/stock-table";
import { stockItems } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function StockPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline">Manage Stock</CardTitle>
                    <CardDescription>Track and manage all company materials and inventory.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Item
                </Button>
            </CardHeader>
            <CardContent>
                <StockTable data={stockItems} />
            </CardContent>
        </Card>
    );
}
