
import React, { useState } from 'react';
import type { Event, TrainingModule } from '../types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { StarIcon } from './icons/StarIcon';
import { GraduationCapIcon } from './icons/GraduationCapIcon';
import { formatDate } from '../utils/helpers';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/Dialog';

const ModuleChooserDialog: React.FC<{
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    modules: TrainingModule[];
    onSelectModule: (slug: string) => void;
}> = ({ isOpen, onOpenChange, modules, onSelectModule }) => {
    
    const handleStartModule = (module: TrainingModule) => {
        onSelectModule(module.slug);
        onOpenChange(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Choose a module</DialogTitle>
                    <DialogDescription>
                        This event has multiple training modules available.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-4">
                    {modules.map(m => (
                        <Card key={m.id} className="rounded-2xl">
                            <CardContent className="p-4 flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">{m.title}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {m.level ?? ""}{m.durationMin ? ` • ${m.durationMin} min` : ""}
                                    </p>
                                </div>
                                <Button onClick={() => handleStartModule(m)} size="sm">Start</Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    )
}


interface EventCardProps {
  id?: string;
  event: Event;
  onView: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onViewModule: (slug: string) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ id, event, onView, isFavorite, onToggleFavorite, onViewModule }) => {
  const [isModuleDialogOpen, setIsModuleDialogOpen] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite();
  };

  const handleOpenModuleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!event.trainingModules) return;

    if (event.trainingModules.length === 1) {
      onViewModule(event.trainingModules[0].slug);
    } else {
      setIsModuleDialogOpen(true);
    }
  };
  
  const hasTrainingModules = event.trainingModules && event.trainingModules.length > 0;

  return (
    <>
      <Card id={id} className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader>
          <div className="relative">
            <img 
              src={event.media[0]?.url || 'https://picsum.photos/400/225'} 
              alt={event.title} 
              className="w-full h-40 object-cover rounded-t-lg"
            />
            <button 
                onClick={handleFavoriteClick}
                className="absolute top-2 right-2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                aria-label={isFavorite ? 'Remove from saved items' : 'Save for later'}
                aria-pressed={isFavorite}
              >
                <StarIcon className={`h-5 w-5 transition-colors ${isFavorite ? 'fill-yellow-400 stroke-yellow-400' : 'fill-transparent stroke-current'}`} />
              </button>
          </div>
          <div className="pt-4">
            <div className="text-xs text-muted-foreground mb-1">
              {event.dateISO ? formatDate(new Date(event.dateISO)) : event.period}
            </div>
            <CardTitle className="text-lg font-bold leading-tight text-dark h-14 overflow-hidden">{event.title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-3">
              {event.summary}
          </p>
        </CardContent>
        <CardFooter className="flex-col items-start space-y-4">
          <div className="flex flex-wrap gap-1">
              {event.themes.slice(0, 2).map(theme => (
                  <Badge key={theme.id} variant="secondary">{theme.name}</Badge>
              ))}
          </div>
          <div className="w-full space-y-2">
            {hasTrainingModules && (
               <Button 
                onClick={handleOpenModuleClick} 
                className="w-full rounded-2xl shadow-sm bg-secondary text-secondary-foreground hover:bg-secondary/90"
                aria-label={`Découvrir le module de formation lié à ${event.title}`}
                variant="secondary"
               >
                  <GraduationCapIcon className="mr-2 h-4 w-4" />
                  🎓 Découvrir le module
               </Button>
            )}
            <Button onClick={onView} className="w-full">Read More</Button>
          </div>
        </CardFooter>
      </Card>

      {hasTrainingModules && event.trainingModules.length > 1 && (
        <ModuleChooserDialog 
            isOpen={isModuleDialogOpen}
            onOpenChange={setIsModuleDialogOpen}
            modules={event.trainingModules}
            onSelectModule={onViewModule}
        />
      )}
    </>
  );
};
