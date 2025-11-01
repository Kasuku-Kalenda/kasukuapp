import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { adminApi } from '../../services/adminApi';
import type { Event } from '../../types';
import { Button } from '../../components/ui/Button';

type AdminView = 'adminDashboard' | 'adminEvents' | 'adminModules' | 'adminThemes' | 'adminNewEvent' | 'adminEditEvent';

interface AdminEventsPageProps {
  navigateTo: (view: AdminView, id?: string) => void;
}

export const AdminEventsPage: React.FC<AdminEventsPageProps> = ({ navigateTo }) => {
    const [data, setData] = useState<{ items: Event[] }>({ items: [] });
    const [isLoading, setIsLoading] = useState(true);

    const loadEvents = async () => {
        setIsLoading(true);
        const result = await adminApi.listEvents();
        setData(result);
        setIsLoading(false);
    }

    useEffect(() => {
        loadEvents();
    }, []);

    const handleDelete = async (id: string) => {
      if (window.confirm('Are you sure you want to delete this event?')) {
        await adminApi.deleteEvent(id);
        loadEvents(); // Refresh list
      }
    }
    
    return (
        <AdminLayout currentView="adminEvents" navigateTo={navigateTo as any}>
            <div className="container py-6">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-xl font-semibold">Événements</h1>
                    <Button onClick={() => navigateTo('adminNewEvent')}>Créer</Button>
                </div>

                {isLoading ? (
                    <p>Loading events...</p>
                ) : (
                    <div className="grid gap-3">
                        {data.items.map((e: Event) => (
                            <div key={e.id} className="rounded-2xl border bg-card p-4 flex items-center justify-between">
                                <div>
                                    <div className="font-medium">{e.title}</div>
                                    <div className="text-sm text-muted-foreground">{e.slug} • {e.dateISO ?? e.period ?? e.year ?? "—"}</div>
                                </div>
                                <div className="flex gap-2">
                                    <Button onClick={() => navigateTo('adminEditEvent', e.id)}>Éditer</Button>
                                    <Button variant="destructive" size="sm" onClick={() => handleDelete(e.id)}>Delete</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};