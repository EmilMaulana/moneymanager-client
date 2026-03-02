'use client';

import { useState, useCallback } from 'react';
import api from '@/services/api';
import { Category, CategoryPayload } from '@/types/category';
import { toast } from 'sonner';

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/categories');
      const data = response.data.data || response.data;
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      toast.error('Gagal mengambil data kategori.');
    } finally {
      setLoading(false);
    }
  }, []);

  const createCategory = async (payload: CategoryPayload) => {
    try {
      await api.post('/categories', payload);
      toast.success('Kategori berhasil ditambahkan.');
      await fetchCategories();
      return true;
    } catch (error: any) {
      console.error('Failed to create category:', error);
      toast.error(error.response?.data?.message || 'Gagal menambahkan kategori.');
      return false;
    }
  };

  const updateCategory = async (id: number, payload: CategoryPayload) => {
    try {
      await api.put(`/categories/${id}`, payload);
      toast.success('Kategori berhasil diperbarui.');
      await fetchCategories();
      return true;
    } catch (error: any) {
      console.error('Failed to update category:', error);
      toast.error(error.response?.data?.message || 'Gagal memperbarui kategori.');
      return false;
    }
  };

  const deleteCategory = async (id: number) => {
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Kategori berhasil dihapus.');
      await fetchCategories();
      return true;
    } catch (error: any) {
      console.error('Failed to delete category:', error);
      toast.error(error.response?.data?.message || 'Gagal menghapus kategori.');
      return false;
    }
  };

  return {
    categories,
    loading,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  };
}
