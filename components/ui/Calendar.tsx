
import React, { useState, useEffect } from 'react';
import { ChevronLeftIcon } from '../icons/ChevronLeftIcon';
import { ChevronRightIcon } from '../icons/ChevronRightIcon';
import type { Event } from '../../types';
import { THEME_COLORS } from '../../constants';
import { GraduationCapIcon } from '../icons/GraduationCapIcon';
import { formatDate } from '../../utils/helpers';


type CalendarProps = {
  mode: 'single';
  selected: Date | undefined;
  onSelect: (date: Date | undefined) => void;
  className?: string;
  eventsByDayOfYear?: Record<string, Event[]>; // Expects "MM-DD" keys
  onMonthChange?: (date: Date) => void;
};

export const Calendar: React.FC<CalendarProps> = ({ selected, onSelect, className, eventsByDayOfYear, onMonthChange }) => {
  const [currentDate, setCurrentDate] = useState(selected || new Date());

  useEffect(() => {
    if (selected) {
      if (selected.getUTCFullYear() !== currentDate.getUTCFullYear() || selected.getUTCMonth() !== currentDate.getUTCMonth()) {
        setCurrentDate(new Date(selected));
      }
    }
  }, [selected]);

  useEffect(() => {
    onMonthChange?.(currentDate);
  }, [currentDate, onMonthChange]);

  const startOfMonth = new Date(Date.UTC(currentDate.getUTCFullYear(), currentDate.getUTCMonth(), 1));
  const startDate = new Date(startOfMonth);
  startDate.setUTCDate(startDate.getUTCDate() - startDate.getUTCDay());
  
  const days = [];
  let day = new Date(startDate);
  
  while (days.length < 42) {
    days.push(new Date(day));
    day.setUTCDate(day.getUTCDate() + 1);
  }

  const handlePrevMonth = () => {
    setCurrentDate(current => new Date(Date.UTC(current.getUTCFullYear(), current.getUTCMonth() - 1, 1)));
  };

  const handleNextMonth = () => {
    setCurrentDate(current => new Date(Date.UTC(current.getUTCFullYear(), current.getUTCMonth() + 1, 1)));
  };
  
  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newMonth = parseInt(e.target.value, 10);
    setCurrentDate(current => new Date(Date.UTC(current.getUTCFullYear(), newMonth, 1)));
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newYear = parseInt(e.target.value, 10);
    setCurrentDate(current => new Date(Date.UTC(newYear, current.getUTCMonth(), 1)));
  };
  
  const isSameDay = (d1: Date, d2: Date) => d1.getUTCFullYear() === d2.getUTCFullYear() && d1.getUTCMonth() === d2.getUTCMonth() && d1.getUTCDate() === d2.getUTCDate();

  const startYear = 1900;
  const endYear = new Date().getFullYear() + 5;
  const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => endYear - i);
  const months = Array.from({ length: 12 }, (_, i) => 
      new Date(0, i).toLocaleString('default', { month: 'long' })
  );

  return (
    <div className={`p-3 ${className}`}>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <select 
            value={currentDate.getUTCMonth()} 
            onChange={handleMonthChange}
            className="px-2 py-1 border rounded-md focus:ring-2 focus:ring-primary outline-none transition bg-white text-sm font-semibold"
            aria-label="Select month"
          >
            {months.map((month, index) => (
              <option key={month} value={index}>{month}</option>
            ))}
          </select>
          <select 
            value={currentDate.getUTCFullYear()} 
            onChange={handleYearChange}
            className="px-2 py-1 border rounded-md focus:ring-2 focus:ring-primary outline-none transition bg-white text-sm font-semibold"
            aria-label="Select year"
          >
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
        <div>
          <button onClick={handlePrevMonth} className="p-2 rounded-md hover:bg-muted" aria-label="Previous month"><ChevronLeftIcon /></button>
          <button onClick={handleNextMonth} className="p-2 rounded-md hover:bg-muted" aria-label="Next month"><ChevronRightIcon /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center text-sm text-muted-foreground">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1 mt-2">
        {days.map((d, i) => {
          const month = (d.getUTCMonth() + 1).toString().padStart(2, '0');
          const dayOfMonth = d.getUTCDate().toString().padStart(2, '0');
          const dayOfYearKey = `${month}-${dayOfMonth}`;
          const dayEvents = eventsByDayOfYear?.[dayOfYearKey] || [];
          const hasModule = dayEvents.some(e => e.trainingModules && e.trainingModules.length > 0);
          
          const formattedDate = formatDate(d);
          const ariaLabel = hasModule ? `${formattedDate} — training module available` : formattedDate;

          return (
            <button
              key={i}
              onClick={() => onSelect(d)}
              disabled={d.getUTCMonth() !== currentDate.getUTCMonth()}
              title={hasModule ? "Training module available" : ""}
              aria-label={ariaLabel}
              className={`day w-10 h-10 flex flex-col items-center justify-center rounded-full text-sm transition-colors relative mx-auto focus-visible:ring-2 focus-visible:ring-primary/60 outline-none
                ${selected && isSameDay(d, selected) ? 'bg-primary text-primary-foreground hover:bg-primary/90 selected' : ''}
                ${d.getUTCMonth() !== currentDate.getUTCMonth() ? 'text-muted-foreground/50' : ''}
                ${!selected && isSameDay(d, new Date()) ? 'border border-primary' : ''}
              `}
            >
              <span>{d.getUTCDate()}</span>
              {hasModule && d.getUTCMonth() === currentDate.getUTCMonth() && (
                 <GraduationCapIcon className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
              )}
              {dayEvents.length > 0 && !hasModule && d.getUTCMonth() === currentDate.getUTCMonth() && (
                <div className="absolute bottom-1 flex justify-center items-center space-x-0.5">
                  {dayEvents.slice(0, 3).map((event, index) => {
                    const themeSlug = event.themes[0]?.slug;
                    const color = themeSlug ? THEME_COLORS[themeSlug] : '#ccc';
                    return <span key={index} className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }}></span>;
                  })}
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  );
};
