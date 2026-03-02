'use client';

import { useEffect, useState } from 'react';
import { Account, AccountPayload } from '@/types/account';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/stores/useAuthStore';
import { useRouter } from 'next/navigation';
import { Plus, MoreHorizontal, Pencil, Trash2, Loader2, Wallet, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AccountDialog } from '@/modules/accounts/components/AccountDialog';
import { useAccounts } from '@/modules/accounts/hooks/useAccounts';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DashboardLayout } from '@/components/layout/DashboardLayout';

export default function AccountsPage() {
  const { isAuthenticated, _hasHydrated } = useAuthStore();
  const { accounts, loading, fetchAccounts, createAccount, updateAccount, deleteAccount } = useAccounts();
  const router = useRouter();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);

  useEffect(() => {
    if (_hasHydrated) {
      if (!isAuthenticated) {
        router.push('/login');
      } else {
        fetchAccounts();
      }
    }
  }, [_hasHydrated, isAuthenticated, router, fetchAccounts]);

  const handleCreateOrUpdate = async (payload: AccountPayload) => {
    let success = false;
    if (selectedAccount) {
      success = await updateAccount(selectedAccount.id, payload);
    } else {
      success = await createAccount(payload);
    }

    if (success) {
      setIsDialogOpen(false);
      setSelectedAccount(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus akun ini?')) return;
    await deleteAccount(id);
  };

  if (!_hasHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const totalFullBalance = accounts.reduce((acc, curr) => acc + (Number(curr.balance) || 0), 0);

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Accounts</h1>
          <p className="text-muted-foreground">Manage your bank accounts, wallets, and cash.</p>
        </div>
        <Button 
          className="bg-primary hover:bg-primary/90"
          onClick={() => {
            setSelectedAccount(null);
            setIsDialogOpen(true);
          }}
        >
          <Plus className="mr-2 h-4 w-4" /> Add Account
        </Button>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border-l-4 border-l-primary shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Combined Balance</CardTitle>
            <Wallet className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold uppercase-none">Rp {totalFullBalance.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-md overflow-hidden">
        <CardHeader className="bg-white border-b">
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            Your Accounts
          </CardTitle>
          <CardDescription>A list of your registered accounts and their current balances.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {loading && accounts.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground animate-pulse">Loading accounts...</div>
          ) : accounts.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">No accounts found.</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50/50">
                    <TableHead>Account Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                    <TableHead className="w-[80px] text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {accounts.map((account) => (
                    <TableRow key={account.id} className="hover:bg-gray-50 transition-colors">
                      <TableCell className="font-semibold">
                        {account.name}
                      </TableCell>
                      <TableCell>
                        <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase">
                          {account.type}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        Rp {Number(account.balance).toLocaleString()}
                      </TableCell>
                      <TableCell className="text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => {
                              setSelectedAccount(account);
                              setIsDialogOpen(true);
                            }}>
                              <Pencil className="mr-2 h-4 w-4" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-red-600 focus:text-red-600"
                              onClick={() => handleDelete(account.id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <AccountDialog 
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedAccount}
        title={selectedAccount ? 'Edit Account' : 'Add Account'}
      />
    </DashboardLayout>
  );
}
