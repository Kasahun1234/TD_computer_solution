'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  workName: z.string().min(3, {
    message: "Work name must be at least 3 characters.",
  }),
  price: z.coerce.number().min(1, {
    message: "Price must be at least 1.",
  }),
  customerName: z.string().min(2, {
    message: "Customer name must be at least 2 characters.",
  }),
    customerPhone: z.string().regex(/^(\+251|0)?[1-9]\d{8}$/, {
    message: "Please enter a valid Ethiopian phone number.",
  }),
});

export type AddTaskFormValues = z.infer<typeof formSchema>;

interface AddTaskFormProps {
    onSubmit: (values: AddTaskFormValues) => void;
}

export function AddTaskForm({ onSubmit }: AddTaskFormProps) {
  const { toast } = useToast();
  const form = useForm<AddTaskFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      workName: "",
      price: 0,
      customerName: "",
      customerPhone: "",
    },
  });

  function handleFormSubmit(values: AddTaskFormValues) {
    onSubmit(values);
    toast({
      title: "Task Submitted",
      description: `Task "${values.workName}" has been submitted for approval.`,
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="workName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Work/Service Name</FormLabel>
              <FormControl>
               <Input placeholder='e.g., Laptop Screen Replacement' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Service Price (ETB)</FormLabel>
              <FormControl>
                <Input type="number" step="0.01" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="customerName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Customer Name</FormLabel>
              <FormControl>
               <Input placeholder="e.g., John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="customerPhone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Customer Phone</FormLabel>
              <FormControl>
               <Input placeholder="e.g., 0912345678" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className='w-full'>Submit for Approval</Button>
      </form>
    </Form>
  );
}
