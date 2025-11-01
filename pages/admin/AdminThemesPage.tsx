import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { adminApi } from '../../services/adminApi';
import type { Theme } from '../../types';
import { Button } from '../../components/ui/Button';

type AdminView = 'adminDashboard' | 'adminEvents' | 'adminModules' | 'adminThemes' | 'adminNewTheme' | 'adminEditTheme';

interface AdminThemesPageProps {
  navigateTo: (view: AdminView, id?: string) => void;
}

export const AdminThemesPage: React.FC<AdminThemesPageProps> = ({ navigateTo }) => {
    const [data, setData] = useState<{ items: Theme[] }>({ items: [] });
    const [isLoading, setIsLoading] = useState(true);

    const loadThemes = async () => {
        setIsLoading(true);
        const result = await adminApi.listThemes();
        setData(result);
        setIsLoading(false);
    }

    useEffect(() => {
        loadThemes();
    }, []);

     const handleDelete = async (id: string) => {
      if (window.confirm('Are you sure you want to delete this theme?')) {
        await adminApi.deleteTheme(id);
        loadThemes(); // Refresh list
      }
    }

    return (
        <AdminLayout currentView="adminThemes" navigateTo={navigateTo as any}>
            <div className="container py-6">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-xl font-semibold">Thèmes</h1>
                    <Button onClick={() => navigateTo('adminNewTheme')}>Créer</Button>
                </div>
                {isLoading ? <p>Loading themes...</p> : (
                    <div className="grid gap-2">
                        {data.items.map((t: any) => (
                        <div key={t.id} className="border rounded-2xl bg-card p-3 flex items-center justify-between">
                            <div>
                            <div className="font-medium">{t.name}</div>
                            <div className="text-sm text-muted-foreground">{t.slug}</div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button onClick={() => navigateTo('adminEditTheme', t.id)}>Éditer</Button>
                                <Button variant="destructive" size="sm" onClick={() => handleDelete(t.id)}>Delete</Button>
                            </div>
                        </div>
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}