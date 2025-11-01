import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { adminApi } from '../../services/adminApi';
import type { FeaturedItem } from '../../types';
import { Button } from '../../components/ui/Button';

type AdminView = 'adminDashboard' | 'adminEvents' | 'adminModules' | 'adminThemes' | 'adminFeatured' | 'adminNewFeatured' | 'adminEditFeatured';

interface AdminFeaturedPageProps {
  navigateTo: (view: AdminView, id?: string) => void;
}

export const AdminFeaturedPage: React.FC<AdminFeaturedPageProps> = ({ navigateTo }) => {
    const [data, setData] = useState<{ items: FeaturedItem[] }>({ items: [] });
    const [isLoading, setIsLoading] = useState(true);

    const loadItems = async () => {
        setIsLoading(true);
        const result = await adminApi.listFeatured();
        setData(result);
        setIsLoading(false);
    }

    useEffect(() => {
        loadItems();
    }, []);

    const handleDelete = async (id: string) => {
      if (window.confirm('Are you sure you want to delete this featured item?')) {
        await adminApi.deleteFeatured(id);
        loadItems();
      }
    }
    
    return (
        <AdminLayout currentView="adminFeatured" navigateTo={navigateTo as any}>
            <div className="container py-6">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-xl font-semibold">Gestion "À la une"</h1>
                    <Button onClick={() => navigateTo('adminNewFeatured')}>Créer</Button>
                </div>

                {isLoading ? (
                    <p>Loading items...</p>
                ) : (
                    <div className="grid gap-3">
                        {data.items.map((item) => (
                            <div key={item.id} className="rounded-2xl border bg-card p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <img src={item.imageUrl} alt={item.title} className="w-12 h-12 rounded-full object-cover bg-muted" />
                                    <div>
                                        <div className="font-medium">{item.title}</div>
                                        <div className="text-sm text-muted-foreground">Order: {item.order} • Status: {item.active ? 'Active' : 'Inactive'}</div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button onClick={() => navigateTo('adminEditFeatured', item.id)}>Éditer</Button>
                                    <Button variant="destructive" size="sm" onClick={() => handleDelete(item.id)}>Delete</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};