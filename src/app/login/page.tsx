import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Computer } from 'lucide-react';

export default function LoginPage() {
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
          <CardTitle className="font-headline text-3xl">Welcome Back</CardTitle>
          <CardDescription>Select your role to sign in to your dashboard</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Button asChild size="lg" className="w-full">
            <Link href="/dashboard?role=admin">Login as Admin</Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="w-full">
            <Link href="/dashboard?role=employee">Login as Employee</Link>
          </Button>
        </CardContent>
      </Card>
      <footer className="absolute bottom-4 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} TD Computer Solution. All rights reserved.
      </footer>
    </main>
  );
}
