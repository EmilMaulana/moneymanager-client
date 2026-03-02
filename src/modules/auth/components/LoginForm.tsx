'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import api from '@/services/api';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/useAuthStore';

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

export function LoginForm() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      console.log('Attempting login for:', values.email);
      const response = await api.post('/login', values);
      console.group('Login API Response Debug');
      console.log('Status:', response.status);
      console.log('Data:', response.data);
      console.groupEnd();
      
      const data = response.data;
      
      // Flexible extraction of token and user
      const token = data.token || data.access_token || data.data?.token || data.data?.access_token;
      const user = data.user || data.data?.user || data.profile || data.data?.profile || data.data;
      const message = data.message || data.data?.message || 'Login successful!';

      if (token) {
        // If user is missing but token is present, we might still be able to proceed
        // or the user info might be the data itself
        const finalUser = (typeof user === 'object' && user !== null) ? user : { email: values.email };
        
        setAuth(finalUser, token);
        toast.success(message);
        router.push('/transactions'); 
      } else {
        console.error('Login failed: Token not found in response', data);
        toast.error('Gagal login: Token tidak ditemukan dalam response. Cek console log.');
      }
    } catch (error) {
      console.error('Detailed Login Error:', error);
      if (error instanceof AxiosError && error.response) {
        console.error('Error Response:', error.response.data);
        const errorMsg = error.response.data.message || error.response.data.error || 'Login failed';
        toast.error(errorMsg);
      } else {
        toast.error('Koneksi ke server gagal. Pastikan jaringan internet stabil.');
      }
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto border-t-4 border-primary shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">Login</CardTitle>
        <CardDescription>Enter your email and password to access your account.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="user@example.com" type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input placeholder="********" type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex flex-col space-y-2 text-sm text-gray-500">
        <div className="flex justify-center">
          Don't have an account? <a href="/register" className="ml-1 text-primary hover:underline font-semibold">Register</a>
        </div>
        <div className="flex justify-center">
          <a href="/" className="hover:underline">Back to Landing Page</a>
        </div>
      </CardFooter>
    </Card>
  );
}
