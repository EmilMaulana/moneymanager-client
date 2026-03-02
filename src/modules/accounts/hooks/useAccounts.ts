'use client';

import { useState, useCallback } from 'react';
import api from '@/services/api';
import { Account, AccountPayload } from '@/types/account';
import { toast } from 'sonner';

export function useAccounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAccounts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/accounts');
      const data = response.data.data || response.data;
      setAccounts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch accounts:', error);
      toast.error('Gagal mengambil data akun.');
    } finally {
      setLoading(false);
    }
  }, []);

  const createAccount = async (payload: AccountPayload) => {
    try {
      await api.post('/accounts', payload);
      toast.success('Akun berhasil ditambahkan.');
      await fetchAccounts();
      return true;
    } catch (error: any) {
      console.error('Failed to create account:', error);
      toast.error(error.response?.data?.message || 'Gagal menambahkan akun.');
      return false;
    }
  };

  const updateAccount = async (id: number, payload: AccountPayload) => {
    try {
      await api.put(`/accounts/${id}`, payload);
      toast.success('Akun berhasil diperbarui.');
      await fetchAccounts();
      return true;
    } catch (error: any) {
      console.error('Failed to update account:', error);
      toast.error(error.response?.data?.message || 'Gagal memperbarui akun.');
      return false;
    }
  };

  const deleteAccount = async (id: number) => {
    try {
      await api.delete(`/accounts/${id}`);
      toast.success('Akun berhasil dihapus.');
      await fetchAccounts();
      return true;
    } catch (error: any) {
      console.error('Failed to delete account:', error);
      toast.error(error.response?.data?.message || 'Gagal menghapus akun.');
      return false;
    }
  };

  return {
    accounts,
    loading,
    fetchAccounts,
    createAccount,
    updateAccount,
    deleteAccount,
  };
}
