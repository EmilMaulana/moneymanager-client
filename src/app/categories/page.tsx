'use client';

import { useEffect, useState } from 'react';
import { Category, CategoryPayload } from '@/types/category';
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
import { Plus, MoreHorizontal, Pencil, Trash2, Loader2, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CategoryDialog } from '@/modules/categories/components/CategoryDialog';
import { useCategories } from '@/modules/categories/hooks/useCategories';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DashboardLayout } from '@/components/layout/DashboardLayout';

export default function CategoriesPage() {
  const { isAuthenticated, _hasHydrated } = useAuthStore();
  const { categories, loading, fetchCategories, createCategory, updateCategory, deleteCategory } = useCategories();
  const router = useRouter();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  useEffect(() => {
    if (_hasHydrated) {
      if (!isAuthenticated) {
        router.push('/login');
      } else {
        fetchCategories();
      }
    }
  }, [_hasHydrated, isAuthenticated, router, fetchCategories]);

  const handleCreateOrUpdate = async (payload: CategoryPayload) => {
    let success = false;
    if (selectedCategory) {
      success = await updateCategory(selectedCategory.id, payload);
    } else {
      success = await createCategory(payload);
    }

    if (success) {
      setIsDialogOpen(false);
      setSelectedCategory(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus kategori ini?')) return;
    await deleteCategory(id);
  };

  if (!_hasHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
          <p className="text-muted-foreground">Manage your income and expense categories.</p>
        </div>
        <Button 
          className="bg-primary hover:bg-primary/90"
          onClick={() => {
            setSelectedCategory(null);
            setIsDialogOpen(true);
          }}
        >
          <Plus className="mr-2 h-4 w-4" /> Add Category
        </Button>
      </div>

      <Card className="shadow-md overflow-hidden">
        <CardHeader className="bg-white border-b">
          <CardTitle className="flex items-center gap-2">
            <Tag className="h-5 w-5 text-primary" />
            Your Categories
          </CardTitle>
          <CardDescription>Organize your transactions with these categories.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {loading && categories.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground animate-pulse">Loading categories...</div>
          ) : categories.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">No categories found.</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50/50">
                    <TableHead>Icon & Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Color</TableHead>
                    <TableHead className="w-[80px] text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category.id} className="hover:bg-gray-50 transition-colors">
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
                            style={{ backgroundColor: category.color || '#541FAB' }}
                          >
                            {category.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-semibold">{category.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                          category.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {category.type}
                        </span>
                      </TableCell>
                      <TableCell>
                         <div className="flex items-center gap-2">
                           <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: category.color || '#541FAB' }} />
                           <code className="text-xs text-muted-foreground">{category.color || '#541FAB'}</code>
                         </div>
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
                              setSelectedCategory(category);
                              setIsDialogOpen(true);
                            }}>
                              <Pencil className="mr-2 h-4 w-4" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-red-600 focus:text-red-600"
                              onClick={() => handleDelete(category.id)}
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

      <CategoryDialog 
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedCategory}
        title={selectedCategory ? 'Edit Category' : 'Add Category'}
      />
    </DashboardLayout>
  );
}
