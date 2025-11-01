import { EVENTS, THEMES, ALL_TRAINING_MODULES, CREATORS, FEATURED_ITEMS } from '../constants';
import type { Event, Theme, TrainingModule, FeaturedStory } from '../types';

interface EventFilterOptions {
  query?: string;
  theme?: string;
  country?: string;
  date?: string; // YYYY-MM-DD
  year?: number;
}

interface ModuleFilterOptions {
    query?: string;
    level?: string;
    lang?: string;
    tag?: string;
    type?: "video" | "audio" | "pdf" | "quiz";
    minDuration?: number;
    maxDuration?: number;
    creator?: string;
    eventSlug?: string;
    page?: number;
    limit?: number;
}

const simulateDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getEvents = async (filters: EventFilterOptions = {}): Promise<Event[]> => {
  await simulateDelay(300);

  let filteredEvents = EVENTS;

  if (filters.query) {
    const query = filters.query.toLowerCase();
    filteredEvents = filteredEvents.filter(event =>
      event.title.toLowerCase().includes(query) ||
      event.summary.toLowerCase().includes(query)
    );
  }

  if (filters.theme) {
    filteredEvents = filteredEvents.filter(event =>
      event.themes.some(theme => theme.slug === filters.theme)
    );
  }

  if (filters.country) {
    filteredEvents = filteredEvents.filter(event => event.countryCode === filters.country);
  }

  if (filters.year) {
    const year = Number(filters.year);
    if (!isNaN(year)) {
      filteredEvents = filteredEvents.filter(event => event.year === year);
    }
  }

  if (filters.date) {
    const targetDate = new Date(filters.date);
    const targetMonth = targetDate.getMonth();
    const targetDay = targetDate.getDate();

    filteredEvents = filteredEvents.filter(event => {
      if (!event.dateISO) return false;
      const eventDate = new Date(event.dateISO);
      return eventDate.getMonth() === targetMonth && eventDate.getDate() === targetDay;
    });
  }

  return filteredEvents;
};

export const getModules = async (filters: ModuleFilterOptions = {}): Promise<{
    items: TrainingModule[],
    page: number,
    totalPages: number,
    totalItems: number
}> => {
    await simulateDelay(300);
    let filteredModules = ALL_TRAINING_MODULES;

    if (filters.query) {
        const q = filters.query.toLowerCase();
        filteredModules = filteredModules.filter(m => 
            m.title.toLowerCase().includes(q) ||
            m.summary.toLowerCase().includes(q) ||
            m.objectives.some(o => o.toLowerCase().includes(q)) ||
            m.tags?.some(t => t.toLowerCase().includes(q))
        );
    }
    if (filters.level) {
        filteredModules = filteredModules.filter(m => m.level === filters.level);
    }
    if (filters.lang) {
        filteredModules = filteredModules.filter(m => m.language === filters.lang);
    }
    if (filters.minDuration) {
        filteredModules = filteredModules.filter(m => (m.durationMin || 0) >= filters.minDuration!);
    }
    if (filters.maxDuration) {
        filteredModules = filteredModules.filter(m => (m.durationMin || 0) <= filters.maxDuration!);
    }
    if (filters.type) {
        filteredModules = filteredModules.filter(m => 
            m.sections.some(s => s.lessons.some(l => l.type === filters.type))
        );
    }
     if (filters.tag) {
        const tag = filters.tag.toLowerCase();
        filteredModules = filteredModules.filter(m => m.tags?.some(t => t.toLowerCase() === tag));
    }
    if (filters.creator) {
        const creatorId = filters.creator;
        filteredModules = filteredModules.filter(m => m.creators.some(c => c.id === creatorId));
    }
     if (filters.eventSlug) {
        const event = EVENTS.find(e => e.slug === filters.eventSlug);
        if(event) {
            filteredModules = filteredModules.filter(m => m.eventIds.includes(event.id));
        } else {
            filteredModules = [];
        }
    }
    
    // Pagination
    const page = filters.page || 1;
    const limit = filters.limit || 12;
    const totalItems = filteredModules.length;
    const totalPages = Math.ceil(totalItems / limit);
    const paginatedItems = filteredModules.slice((page - 1) * limit, page * limit);

    return {
        items: paginatedItems,
        page,
        totalPages,
        totalItems,
    };
};


export const getThemes = async (): Promise<Theme[]> => {
  await simulateDelay(100);
  return [...THEMES];
};

export const getCountries = async (): Promise<{ code: string; name: string }[]> => {
  await simulateDelay(100);
  const countryCodes = [...new Set(EVENTS.map(e => e.countryCode).filter(Boolean))];
  // In a real app, this would be a proper country list
  const countryMap: { [key: string]: string } = {
    US: 'United States',
    GB: 'United Kingdom',
    DE: 'Germany',
    IT: 'Italy',
    CO: 'Colombia',
    ZA: 'South Africa',
    ET: 'Ethiopia',
    GH: 'Ghana',
    EG: 'Egypt',
    ML: 'Mali',
    SN: 'Senegal',
    CD: 'DR Congo',
    BF: 'Burkina Faso',
    NG: 'Nigeria',
    KE: 'Kenya',
    LY: 'Libya',
    AO: 'Angola',
    MR: 'Mauritania',
    TZ: 'Tanzania',
    UN: 'International'
  };
  return countryCodes.map(code => ({ code: code!, name: countryMap[code!] || code! }));
};

export const getModuleCreators = async (): Promise<{id: string; name: string}[]> => {
    await simulateDelay(50);
    return CREATORS.map(c => ({ id: c.id, name: c.name }));
};

export const getFeaturedItems = async (limit = 12): Promise<FeaturedStory[]> => {
    await simulateDelay(150);
    const now = new Date();

    const activeItems = FEATURED_ITEMS.filter(item => {
        const startDate = new Date(item.startDate);
        const endDate = new Date(item.endDate);
        endDate.setHours(23, 59, 59, 999); // include the whole end day
        return item.active && now >= startDate && now <= endDate;
    });

    const transformedItems: FeaturedStory[] = [];
    for (const item of activeItems) {
        const event = EVENTS.find(e => e.id === item.eventId);
        if (!event) continue;

        const module = event.trainingModules?.find(m => m.slug === item.ctaTo);
        if (!module) continue;

        transformedItems.push({
            id: item.id,
            title: item.title,
            subtitle: item.subtitle,
            imageUrl: item.imageUrl,
            eventSlug: event.slug,
            dateISO: event.dateISO ? new Date(event.dateISO + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }).replace('.', '') : null,
            moduleSlug: module.slug,
            ctaLabel: item.ctaLabel,
            ctaTo: module.slug,
        });
    }
    
    const sortedFeaturedItems = activeItems.sort((a,b) => a.order - b.order);
    const finalItems = sortedFeaturedItems.map(item => transformedItems.find(t => t.id === item.id)).filter(Boolean) as FeaturedStory[];
    
    return finalItems.slice(0, limit);
}