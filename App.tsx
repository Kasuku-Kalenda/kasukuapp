

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CalendarPage } from './pages/CalendarPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { TimelinePage } from './pages/TimelinePage';
import { ModulePage } from './pages/ModulePage';
import { ModulesIndexPage } from './pages/ModulesIndexPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminEventsPage } from './pages/admin/AdminEventsPage';
import { AdminModulesPage } from './pages/admin/AdminModulesPage';
import { AdminThemesPage } from './pages/admin/AdminThemesPage';
import { AdminFeaturedPage } from './pages/admin/AdminFeaturedPage';
import { EventFormPage } from './pages/admin/forms/EventFormPage';
import { ModuleFormPage } from './pages/admin/forms/ModuleFormPage';
import { ThemeFormPage } from './pages/admin/forms/ThemeFormPage';
import { FeaturedFormPage } from './pages/admin/forms/FeaturedFormPage';
import { AuthProvider, useAuth } from './hooks/useAuth';
import type { Event, TrainingModule } from './types';
import { EVENTS, ALL_TRAINING_MODULES } from './constants';


type View = 'home' | 'calendar' | 'favorites' | 'event' | 'timeline' | 'module' | 'modules' | 
            'adminLogin' | 'adminDashboard' | 'adminEvents' | 'adminModules' | 'adminThemes' |
            'adminNewEvent' | 'adminEditEvent' | 'adminNewModule' | 'adminEditModule' |
            'adminNewTheme' | 'adminEditTheme' | 'adminFeatured' | 'adminNewFeatured' | 'adminEditFeatured';

const AppContent: React.FC = () => {
  const [view, setView] = useState<View>('calendar');
  const [previousView, setPreviousView] = useState<View | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [selectedModule, setSelectedModule] = useState<TrainingModule | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [scrollTargetId, setScrollTargetId] = useState<string | null>(null);
  const scrollPositions = useRef<Partial<Record<View, number>>>({});
  const { session } = useAuth();

  const navigateTo = useCallback((newView: View, id?: string) => {
    if (view !== newView || (id && id !== selectedItemId)) {
      scrollPositions.current[view] = window.scrollY;
      setScrollTargetId(null);
      setPreviousView(view);
      setView(newView);
      setSelectedItemId(id ?? null);
      window.scrollTo(0, 0);
    }
  }, [view, selectedItemId]);

  const viewEvent = useCallback((event: Event) => {
    scrollPositions.current[view] = window.scrollY;
    setScrollTargetId(event.id); 
    setPreviousView(view);
    setSelectedEvent(event);
    setView('event');
    window.scrollTo(0, 0);
  }, [view]);
  
  const navigateToModule = useCallback((moduleSlug: string) => {
      const module = ALL_TRAINING_MODULES.find(m => m.slug === moduleSlug);
      
      if (module) {
          scrollPositions.current[view] = window.scrollY;
          setPreviousView(view);
          setSelectedModule(module);
          setView('module');
          window.scrollTo(0, 0);
      } else {
          console.error(`Module with slug ${moduleSlug} not found.`);
      }
  }, [view]);

  const navigateToEventBySlug = useCallback((slug: string) => {
    const event = EVENTS.find(e => e.slug === slug);
    if (event) {
        viewEvent(event);
    } else {
        console.error(`Event with slug ${slug} not found.`);
    }
  }, [viewEvent]);


  const navigateBack = useCallback(() => {
    if (previousView) {
      setView(previousView);
    }
  }, [previousView]);

  useEffect(() => {
    if ((previousView === 'event' || previousView === 'module') && scrollTargetId) {
      return;
    }

    const savedPosition = scrollPositions.current[view];
    if (typeof savedPosition === 'number') {
      setTimeout(() => window.scrollTo({ top: savedPosition, behavior: 'auto' }), 0);
    }
  }, [view, previousView, scrollTargetId]);
  
  // Effect to redirect if not authorized for admin pages
  useEffect(() => {
    const userRole = session?.user?.role;
    const isAuthorizedAdmin = userRole === 'SUPERADMIN' || userRole === 'EDITOR';
    if (view.startsWith('admin') && view !== 'adminLogin' && !isAuthorizedAdmin) {
      setView('adminLogin');
    }
  }, [view, session]);


  const onScrolled = useCallback(() => {
    setScrollTargetId(null);
  }, []);

  const renderView = () => {
    const userRole = session?.user?.role;
    const isAuthorizedAdmin = userRole === 'SUPERADMIN' || userRole === 'EDITOR';
    
    // Admin View Protection
    if (view.startsWith('admin') && view !== 'adminLogin' && !isAuthorizedAdmin) {
        return <AdminLoginPage navigateTo={navigateTo} />;
    }
    
    const shouldScrollToId = (previousView === 'event' || previousView === 'module') ? scrollTargetId : null;
    
    const viewEventById = (eventId: string) => {
        const event = EVENTS.find(e => e.id === eventId);
        if (event) {
            viewEvent(event);
        } else {
            console.error(`Event with ID ${eventId} not found.`);
        }
    };
    
    switch (view) {
      // Public views
      case 'home':
        return <HomePage onViewEvent={viewEvent} scrollToId={shouldScrollToId} onScrolled={onScrolled} navigateToModule={navigateToModule}/>;
      case 'calendar':
        return <CalendarPage onViewEvent={viewEvent} navigateToModule={navigateToModule} navigateToEventBySlug={navigateToEventBySlug} />;
      case 'timeline':
        return <TimelinePage onViewEvent={viewEvent} scrollToId={shouldScrollToId} onScrolled={onScrolled} />;
      case 'favorites':
        return <FavoritesPage onViewEvent={viewEvent} navigateToModule={navigateToModule} />;
      case 'modules':
        return <ModulesIndexPage navigateToModule={navigateToModule} />;
      case 'event':
        return selectedEvent ? <EventDetailPage event={selectedEvent} onBack={navigateBack} fromView={previousView || 'home'} navigateToModule={navigateToModule} /> : <HomePage onViewEvent={viewEvent} navigateToModule={navigateToModule} />;
      case 'module':
        return selectedModule ? <ModulePage module={selectedModule} onNavigateToEvent={viewEventById} onBack={navigateBack} /> : <HomePage onViewEvent={viewEvent} navigateToModule={navigateToModule} />;
      
      // Admin views
      case 'adminLogin':
        return <AdminLoginPage navigateTo={navigateTo} />;
      case 'adminDashboard':
        return <AdminDashboardPage navigateTo={navigateTo as any} />;
      case 'adminEvents':
          return <AdminEventsPage navigateTo={navigateTo as any}/>;
      case 'adminModules':
          return <AdminModulesPage navigateTo={navigateTo as any}/>;
      case 'adminThemes':
          return <AdminThemesPage navigateTo={navigateTo as any}/>;
      case 'adminFeatured':
          return <AdminFeaturedPage navigateTo={navigateTo as any}/>;
      case 'adminNewEvent':
          return <EventFormPage mode="create" onSave={() => navigateTo('adminEvents')} />;
      case 'adminEditEvent':
          return <EventFormPage mode="edit" id={selectedItemId} onSave={() => navigateTo('adminEvents')} />;
      case 'adminNewModule':
          return <ModuleFormPage mode="create" onSave={() => navigateTo('adminModules')} />;
      case 'adminEditModule':
          return <ModuleFormPage mode="edit" id={selectedItemId} onSave={() => navigateTo('adminModules')} />;
      case 'adminNewTheme':
          return <ThemeFormPage mode="create" onSave={() => navigateTo('adminThemes')} />;
      case 'adminEditTheme':
          return <ThemeFormPage mode="edit" id={selectedItemId} onSave={() => navigateTo('adminThemes')} />;
      case 'adminNewFeatured':
          return <FeaturedFormPage mode="create" onSave={() => navigateTo('adminFeatured')} />;
      case 'adminEditFeatured':
          return <FeaturedFormPage mode="edit" id={selectedItemId} onSave={() => navigateTo('adminFeatured')} />;

      default:
        return <HomePage onViewEvent={viewEvent} navigateToModule={navigateToModule}/>;
    }
  };

  const isPublicView = !view.startsWith('admin');

  return (
    <>
      {isPublicView ? (
         <Layout currentView={view as any} navigateTo={navigateTo as any}>
            {renderView()}
         </Layout>
      ) : (
        renderView()
      )}
    </>
  );
}

export default function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    )
}