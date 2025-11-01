import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { adminApi } from '../../services/adminApi';
import type { TrainingModule } from '../../types';
import { Button } from '../../components/ui/Button';

type AdminView = 'adminDashboard' | 'adminEvents' | 'adminModules' | 'adminThemes' | 'adminNewModule' | 'adminEditModule';

interface AdminModulesPageProps {
  navigateTo: (view: AdminView, id?: string) => void;
}

export const AdminModulesPage: React.FC<AdminModulesPageProps> = ({ navigateTo }) => {
    const [data, setData] = useState<{ items: TrainingModule[] }>({ items: [] });
    const [isLoading, setIsLoading] = useState(true);

    const loadModules = async () => {
        setIsLoading(true);
        const result = await adminApi.listModules();
        setData(result);
        setIsLoading(false);
    }

    useEffect(() => {
        loadModules();
    }, []);

    const handleDelete = async (id: string) => {
      if (window.confirm('Are you sure you want to delete this module?')) {
        await adminApi.deleteModule(id);
        loadModules(); // Refresh list
      }
    }

    return (
        <AdminLayout currentView="adminModules" navigateTo={navigateTo as any}>
            <div className="container py-6">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-xl font-semibold">Modules</h1>
                    <Button onClick={() => navigateTo('adminNewModule')}>Créer</Button>
                </div>
                 {isLoading ? (
                    <p>Loading modules...</p>
                ) : (
                    <div className="grid gap-3">
                        {data.items.map((m: any) => (
                        <div key={m.id} className="rounded-2xl border bg-card p-4 flex items-center justify-between">
                            <div>
                            <div className="font-medium">{m.title}</div>
                            <div className="text-sm text-muted-foreground">{m.slug} • {m.level ?? '—'} • {m.language ?? '—'}</div>
                            </div>
                            <div className="flex gap-2">
                                <Button onClick={() => navigateTo('adminEditModule', m.id)}>Éditer</Button>
                                <Button variant="destructive" size="sm" onClick={() => handleDelete(m.id)}>Delete</Button>
                            </div>
                        </div>
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};