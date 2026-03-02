'use client';

import { useState, useCallback } from 'react';
import api from '@/services/api';
import { Transaction, TransactionPayload } from '@/types/transaction';
import { toast } from 'sonner';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/transactions');
      const data = response.data.data || response.data;
      setTransactions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
      toast.error('Gagal mengambil data transaksi.');
    } finally {
      setLoading(false);
    }
  }, []);

  const createTransaction = async (payload: TransactionPayload) => {
    try {
      await api.post('/transactions', payload);
      toast.success('Transaksi berhasil ditambahkan.');
      await fetchTransactions();
      return true;
    } catch (error: any) {
      console.error('Failed to create transaction:', error);
      toast.error(error.response?.data?.message || 'Gagal menambahkan transaksi.');
      return false;
    }
  };

  const updateTransaction = async (id: number, payload: TransactionPayload) => {
    try {
      await api.put(`/transactions/${id}`, payload);
      toast.success('Transaksi berhasil diperbarui.');
      await fetchTransactions();
      return true;
    } catch (error: any) {
      console.error('Failed to update transaction:', error);
      toast.error(error.response?.data?.message || 'Gagal memperbarui transaksi.');
      return false;
    }
  };

  const deleteTransaction = async (id: number) => {
    try {
      await api.delete(`/transactions/${id}`);
      toast.success('Transaksi berhasil dihapus.');
      await fetchTransactions();
      return true;
    } catch (error: any) {
      console.error('Failed to delete transaction:', error);
      toast.error(error.response?.data?.message || 'Gagal menghapus transaksi.');
      return false;
    }
  };

  return {
    transactions,
    loading,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
}
