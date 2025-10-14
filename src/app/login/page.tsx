'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Computer } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { users } from '@/lib/placeholder-data';

export default function LoginPage() {
  const router = useRouter();
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const employeeUsers = users.filter(user => user.role === 'employee');

  const handleEmployeeLogin = () => {
    if (selectedEmployeeId) {
      router.push(`/dashboard?userId=${selectedEmployeeId}`);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 -z-10" />
      <Card className="w-full max-w-sm shadow-2xl backdrop-blur-sm bg-card/80">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <Computer className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-primary">
              TD Solution Manager
            </h1>
          </div>
          <CardTitle className="font-headline text-3xl">Welcome</CardTitle>
          <CardDescription>Select your role to sign in to your dashboard</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Button asChild size="lg" className="w-full">
            <Link href="/dashboard?role=admin">Login as Admin</Link>
          </Button>
          
          <div className="flex flex-col gap-4">
              <Select onValueChange={setSelectedEmployeeId}>
                <SelectTrigger className="w-full h-11">
                  <SelectValue placeholder="Select Employee to Login" />
                </SelectTrigger>
                <SelectContent>
                  {employeeUsers.map(employee => (
                    <SelectItem key={employee.id} value={employee.id}>
                      {employee.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button 
                variant="secondary" 
                size="lg" 
                className="w-full"
                onClick={handleEmployeeLogin}
                disabled={!selectedEmployeeId}
              >
                Login as Employee
              </Button>
          </div>
        </CardContent>
      </Card>
      <footer className="absolute bottom-4 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} TD Computer Solution. All rights reserved.
      </footer>
    </main>
  );
}
