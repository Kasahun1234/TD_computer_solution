'use client';

import * as React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { StockTable } from "@/components/tables/stock-table";
import { stockItems as initialStockItems } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { AddStockItemForm } from "@/components/forms/add-stock-item-form";
import type { StockItem } from '@/lib/placeholder-data';
import useLocalStorage from '@/hooks/use-local-storage';

export default function StockPage() {
    const [isDialogOpen, setIsDialogOpen] = React.useState(false);
    const [stockData, setStockData] = useLocalStorage<StockItem[]>('stockData', initialStockItems);

    const handleFormSubmit = (newItem: Omit<StockItem, 'id' | 'status' | 'lastUpdated'>) => {
        const newStockItem: StockItem = {
            id: `STK-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
            ...newItem,
            status: 'in',
            lastUpdated: new Date().toISOString(),
        };
        setStockData(prevData => [...prevData, newStockItem]);
        setIsDialogOpen(false);
    };


    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline">Manage Stock</CardTitle>
                        <CardDescription>Track and manage all company materials and inventory.</CardDescription>
                    </div>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add New Item
                        </Button>
                    </DialogTrigger>
                </CardHeader>
                <CardContent>
                    <StockTable data={stockData} />
                </CardContent>
            </Card>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add New Stock Item</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to add a new item to your inventory.
                    </DialogDescription>
                </DialogHeader>
                <AddStockItemForm onSubmit={handleFormSubmit} />
            </DialogContent>
        </Dialog>
    );
}
