import React from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { EVENTS, ALL_TRAINING_MODULES, THEMES, CREATORS, FEATURED_ITEMS } from '../../constants';
import { ContentIcon } from '../../components/icons/ContentIcon';
import { ModulesIcon } from '../../components/icons/ModulesIcon';
import { UsersIcon } from '../../components/icons/UsersIcon';
import { ThemeIcon } from '../../components/icons/ThemeIcon';
import { MegaphoneIcon } from '../../components/icons/MegaphoneIcon';


interface AdminDashboardPageProps {
  navigateTo: (view: 'adminEvents' | 'adminModules' | 'adminThemes' | 'adminNewEvent' | 'adminNewModule' | 'adminFeatured') => void;
}

const StatCard: React.FC<{title: string, value: number, icon: React.ReactNode, onClick: () => void}> = ({title, value, icon, onClick}) => (
    <Card onClick={onClick} className="cursor-pointer hover:bg-muted/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
        </CardContent>
    </Card>
);

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ navigateTo }) => {
  return (
    <AdminLayout currentView="adminDashboard" navigateTo={navigateTo as any}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">
                    An overview of your content and activities.
                </p>
            </div>
            <div className="flex gap-2">
                <Button onClick={() => navigateTo('adminNewEvent')}>New Event</Button>
                <Button onClick={() => navigateTo('adminNewModule')} variant="secondary">New Module</Button>
            </div>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <StatCard title="Éléments à la une" value={FEATURED_ITEMS.length} icon={<MegaphoneIcon className="h-4 w-4 text-muted-foreground" />} onClick={() => navigateTo('adminFeatured')} />
            <StatCard title="Total Events" value={EVENTS.length} icon={<ContentIcon className="h-4 w-4 text-muted-foreground" />} onClick={() => navigateTo('adminEvents')} />
            <StatCard title="Total Modules" value={ALL_TRAINING_MODULES.length} icon={<ModulesIcon className="h-4 w-4 text-muted-foreground" />} onClick={() => navigateTo('adminModules')} />
            <StatCard title="Total Themes" value={THEMES.length} icon={<ThemeIcon className="h-4 w-4 text-muted-foreground" />} onClick={() => navigateTo('adminThemes')}/>
            <StatCard title="Total Creators" value={CREATORS.length} icon={<UsersIcon className="h-4 w-4 text-muted-foreground" />} onClick={() => {}} />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
                <CardHeader>
                    <CardTitle>Recent Activity (Coming Soon)</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                    <div className="text-center py-12 text-muted-foreground">
                        <p>Audit logs will be displayed here.</p>
                    </div>
                </CardContent>
            </Card>
            <Card className="col-span-3">
                <CardHeader>
                    <CardTitle>Recent Content (Coming Soon)</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="text-center py-12 text-muted-foreground">
                        <p>Recently created/updated content will appear here.</p>
                    </div>
                </CardContent>
            </Card>
        </div>

      </div>
    </AdminLayout>
  );
};