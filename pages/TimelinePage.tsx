import React, { useState, useEffect, useMemo, useLayoutEffect } from 'react';
import type { Event } from '../types';
import { getEvents } from '../services/api';
import { EventCardSkeleton } from '../components/EventCardSkeleton';
import { formatDate } from '../utils/helpers';
import { THEME_COLORS } from '../constants';
import { Badge } from '../components/ui/Badge';

interface TimelinePageProps {
  onViewEvent: (event: Event) => void;
  scrollToId?: string | null;
  onScrolled?: () => void;
}

const getYearFromEvent = (event: Event): number => {
    if (event.year) return event.year;
    if (event.dateISO) return new Date(event.dateISO).getFullYear();
    if (event.period) {
        const match = event.period.match(/\d{4}/);
        if (match) return parseInt(match[0], 10);
        const centuryMatch = event.period.match(/(\d{1,2})/);
        if (centuryMatch) return (parseInt(centuryMatch[1], 10) - 1) * 100;
    }
    return 9999;
};

const TimelineEventCard: React.FC<{ event: Event; onViewEvent: (event: Event) => void; }> = ({ event, onViewEvent }) => (
    <div 
        className="w-full bg-card p-4 rounded-xl shadow-soft hover:shadow-xl transition-shadow cursor-pointer border-l-4"
        style={{ borderColor: THEME_COLORS[event.themes[0]?.slug] || '#ccc' }}
        onClick={() => onViewEvent(event)}
    >
        <p className="text-sm font-semibold text-primary">{event.dateISO ? formatDate(new Date(event.dateISO)) : event.period}</p>
        <h3 className="font-bold text-md text-secondary mt-1">{event.title}</h3>
        <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{event.summary}</p>
        <div className="flex flex-wrap gap-1 mt-3">
            {event.themes.slice(0, 2).map(theme => (
                <Badge key={theme.id} style={{
                    backgroundColor: THEME_COLORS[theme.slug] || '#6c757d',
                    color: '#fff',
                    borderColor: THEME_COLORS[theme.slug] || '#6c757d',
                }}>{theme.name}</Badge>
            ))}
        </div>
    </div>
);


export const TimelinePage: React.FC<TimelinePageProps> = ({ onViewEvent, scrollToId, onScrolled }) => {
    const [events, setEvents] = useState<Event[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useLayoutEffect(() => {
        if (scrollToId && onScrolled) {
            const element = document.getElementById(`timeline-event-${scrollToId}`);
            if (element) {
                element.scrollIntoView({ behavior: 'auto', block: 'center' });
            }
            onScrolled();
        }
    }, [scrollToId, onScrolled]);

    useEffect(() => {
        const fetchAllEvents = async () => {
            setIsLoading(true);
            const allEvents = await getEvents();
            const sortedEvents = allEvents.sort((a, b) => getYearFromEvent(a) - getYearFromEvent(b));
            setEvents(sortedEvents);
            setIsLoading(false);
        };
        fetchAllEvents();
    }, []);

    const eventsByCentury = useMemo(() => {
        const groups: Record<string, Event[]> = {};
        events.forEach(event => {
            const year = getYearFromEvent(event);
            if (year === 9999) return;
            const century = Math.floor(year / 100) + 1;
            const centuryKey = `${century}th Century`;
            if (!groups[centuryKey]) {
                groups[centuryKey] = [];
            }
            groups[centuryKey].push(event);
        });
        return Object.entries(groups);
    }, [events]);

    return (
        <div className="container mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-secondary">A Journey Through Time</h1>
                <p className="mt-4 text-lg text-dark/70 max-w-2xl mx-auto">
                    Scroll through history and discover events as they happened.
                </p>
            </div>

            {isLoading && <div className="space-y-4">
                <EventCardSkeleton />
                <EventCardSkeleton />
                <EventCardSkeleton />
            </div>}
            
            {!isLoading && <div className="relative">
                {/* The timeline's central line */}
                <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border hidden md:block"></div>
                
                {eventsByCentury.map(([century, centuryEvents]) => (
                    <div key={century} className="mb-12">
                        <div className="flex justify-center mb-8">
                            <h2 className="text-2xl font-bold bg-light text-primary px-4 py-2 rounded-full border border-border z-10">{century}</h2>
                        </div>

                        <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-12">
                            {centuryEvents.map((event, index) => (
                                <div 
                                    key={event.id} 
                                    id={`timeline-event-${event.id}`}
                                    className={`col-span-1 flex ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} mb-8 md:mb-12`}
                                >
                                     <div className="md:w-[calc(100%-2rem)]">
                                         <TimelineEventCard event={event} onViewEvent={onViewEvent} />
                                     </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>}
        </div>
    );
};