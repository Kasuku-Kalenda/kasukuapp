import { EVENTS, THEMES, ALL_TRAINING_MODULES, FEATURED_ITEMS } from '../constants';
import type { Event, TrainingModule, Theme, FeaturedItem } from '../types';
import type { EventFormData, ModuleFormData, ThemeFormData, FeaturedFormData } from '../schemas/admin';

const simulateDelay = (ms = 50) => new Promise(res => setTimeout(res, ms));

// --- Events API ---
const listEvents = async () => {
    await simulateDelay();
    // Sort by most recently updated/created
    const sorted = [...EVENTS].sort((a, b) => (b.id > a.id ? 1 : -1));
    return { items: sorted };
};

const getEvent = async (id: string): Promise<Event | null> => {
    await simulateDelay();
    const event = EVENTS.find(e => e.id === id);
    if (!event) return null;
    // Simulate fetching relations
    return { ...event, themeIds: event.themes.map(t => t.id) } as any;
};

const createEvent = async (data: EventFormData) => {
    await simulateDelay();
    const newEvent: Event = {
        id: `evt${Date.now()}`,
        ...data,
        countryCode: data.countryCode ?? undefined,
        dateISO: data.dateISO ?? undefined,
        year: data.year ?? undefined,
        period: data.period ?? undefined,
        themes: THEMES.filter(t => data.themeIds.includes(t.id)),
        media: data.media.map(m => ({...m, id: `med${Math.random()}`})),
        sources: data.sources.map(s => ({...s, id: `src${Math.random()}`})),
    };
    EVENTS.unshift(newEvent); // Add to the beginning of the array
    return newEvent;
};

const updateEvent = async (id: string, data: EventFormData) => {
    await simulateDelay();
    const eventIndex = EVENTS.findIndex(e => e.id === id);
    if (eventIndex === -1) throw new Error("Event not found");

    const updatedEvent: Event = {
        ...EVENTS[eventIndex],
        ...data,
        countryCode: data.countryCode ?? undefined,
        dateISO: data.dateISO ?? undefined,
        year: data.year ?? undefined,
        period: data.period ?? undefined,
        themes: THEMES.filter(t => data.themeIds.includes(t.id)),
        media: data.media.map(m => ({...m, id: m.id || `med${Math.random()}`})),
        sources: data.sources.map(s => ({...s, id: s.id || `src${Math.random()}`})),
    };

    EVENTS[eventIndex] = updatedEvent;
    return updatedEvent;
};

// FIX: Cannot assign to 'EVENTS' because it is an import. Mutate the array in-place instead of reassigning.
const deleteEvent = async (id: string) => {
    await simulateDelay();
    const index = EVENTS.findIndex(e => e.id === id);
    if (index > -1) {
        EVENTS.splice(index, 1);
        return true;
    }
    return false;
};

// --- Themes API ---
const listThemes = async () => {
    await simulateDelay();
    return { items: [...THEMES].sort((a, b) => a.name.localeCompare(b.name)) };
};

const getTheme = async (id: string): Promise<Theme | null> => {
    await simulateDelay();
    return THEMES.find(t => t.id === id) || null;
};

const createTheme = async (data: ThemeFormData) => {
    await simulateDelay();
    const newTheme: Theme = {
        id: `theme${Date.now()}`,
        ...data
    };
    THEMES.push(newTheme);
    return newTheme;
};

const updateTheme = async (id: string, data: ThemeFormData) => {
    await simulateDelay();
    const themeIndex = THEMES.findIndex(t => t.id === id);
    if (themeIndex === -1) throw new Error("Theme not found");
    const updatedTheme = { ...THEMES[themeIndex], ...data };
    THEMES[themeIndex] = updatedTheme;
    return updatedTheme;
};

// FIX: Cannot assign to 'THEMES' because it is an import. Mutate the array in-place instead of reassigning.
const deleteTheme = async (id: string) => {
    await simulateDelay();
    const index = THEMES.findIndex(t => t.id === id);
    if (index > -1) {
        THEMES.splice(index, 1);
        return true;
    }
    return false;
};


// --- Modules API ---
const listModules = async () => {
    await simulateDelay();
    return { items: [...ALL_TRAINING_MODULES].sort((a, b) => (b.updatedAt > a.updatedAt ? 1 : -1)) };
};

const getModule = async (id: string): Promise<TrainingModule | null> => {
    await simulateDelay();
    return ALL_TRAINING_MODULES.find(m => m.id === id) || null;
};

const createModule = async (data: ModuleFormData) => {
    await simulateDelay();
    const newModule: TrainingModule = {
        id: `mod${Date.now()}`,
        ...data,
        creators: [], // Simplified for mock
        sponsors: [],
        updatedAt: new Date().toISOString(),
        sections: data.sections.map(s => ({
            ...s,
            id: s.id || `sec${Math.random()}`,
            lessons: s.lessons.map(l => ({...l, id: l.id || `les${Math.random()}`}))
        }))
    };
    ALL_TRAINING_MODULES.unshift(newModule);
    return newModule;
};

const updateModule = async (id: string, data: ModuleFormData) => {
    await simulateDelay();
    const moduleIndex = ALL_TRAINING_MODULES.findIndex(m => m.id === id);
    if (moduleIndex === -1) throw new Error("Module not found");

    const updatedModule: TrainingModule = {
        ...ALL_TRAINING_MODULES[moduleIndex],
        ...data,
        updatedAt: new Date().toISOString(),
        sections: data.sections.map(s => ({
            ...s,
            id: s.id || `sec${Math.random()}`,
            lessons: s.lessons.map(l => ({...l, id: l.id || `les${Math.random()}`}))
        }))
    };
    ALL_TRAINING_MODULES[moduleIndex] = updatedModule;
    return updatedModule;
};

// FIX: Cannot assign to 'ALL_TRAINING_MODULES' because it is an import. Mutate the array in-place instead of reassigning.
const deleteModule = async (id: string) => {
    await simulateDelay();
    const index = ALL_TRAINING_MODULES.findIndex(m => m.id === id);
    if (index > -1) {
        ALL_TRAINING_MODULES.splice(index, 1);
        return true;
    }
    return false;
};

// --- Featured API ---
const listFeatured = async () => {
    await simulateDelay();
    return { items: [...FEATURED_ITEMS].sort((a, b) => a.order - b.order) };
};

const getFeatured = async (id: string): Promise<FeaturedItem | null> => {
    await simulateDelay();
    return FEATURED_ITEMS.find(f => f.id === id) || null;
};

const createFeatured = async (data: FeaturedFormData) => {
    await simulateDelay();
    const newItem: FeaturedItem = { id: `feat${Date.now()}`, ...data };
    FEATURED_ITEMS.push(newItem);
    return newItem;
};

const updateFeatured = async (id: string, data: FeaturedFormData) => {
    await simulateDelay();
    const index = FEATURED_ITEMS.findIndex(f => f.id === id);
    if (index === -1) throw new Error("Featured item not found");
    const updatedItem: FeaturedItem = { ...FEATURED_ITEMS[index], ...data };
    FEATURED_ITEMS[index] = updatedItem;
    return updatedItem;
};

const deleteFeatured = async (id: string) => {
    await simulateDelay();
    const index = FEATURED_ITEMS.findIndex(f => f.id === id);
    if (index > -1) {
        FEATURED_ITEMS.splice(index, 1);
        return true;
    }
    return false;
};


export const adminApi = {
    listEvents, getEvent, createEvent, updateEvent, deleteEvent,
    listThemes, getTheme, createTheme, updateTheme, deleteTheme,
    listModules, getModule, createModule, updateModule, deleteModule,
    listFeatured, getFeatured, createFeatured, updateFeatured, deleteFeatured,
};