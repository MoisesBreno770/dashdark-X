import { useRef, useState, useEffect } from 'react';
import { format } from 'date-fns';
import { DateRange } from 'react-date-range';
import type { Range } from 'react-date-range';

import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

import IconCalendar from '../../assets/images/icons/calendar.svg?react';
import IconArrowDown from '../../assets/images/icons/arrowDown.svg?react';

type CustomRange = Range & { color?: string };

export const DateRangePickerAnalytics = () => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [range, setRange] = useState<CustomRange[]>([
    { startDate: new Date(), endDate: new Date(), key: 'selection', color: '#6366f1' },
  ]);
  const [calendarWidth, setCalendarWidth] = useState<number | null>(null);

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const calendarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (buttonRef.current) {
      setCalendarWidth(buttonRef.current.offsetWidth);
    }
  }, [showCalendar]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setShowCalendar(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleChange = (item: { selection: Range }) => {
    const sel = item.selection;
    setRange([sel]);

    if (sel.endDate && sel.endDate.getTime() !== sel.startDate.getTime()) {
      setShowCalendar(false);
    }
  };

  const formattedRange = `${format(range[0].startDate!, 'MMM yyyy')} – ${format(
    range[0].endDate ?? range[0].startDate!,
    'MMM yyyy'
  )}`;

  return (
    <div className="relative inline-block w-full">
      <button
        ref={buttonRef}
        onClick={() => setShowCalendar((prev) => !prev)}
        className="cursor-pointer flex items-center w-[113px] h-[30px] justify-between bg-[#0A1330] px-[9px] rounded-md border-[0.6px] border-[#0B1739] hover:bg-[#1e293b] transition"
      >
        <IconCalendar className="w-[10px] h-[10px] text-[#94a3b8]" />
        {/* <span className="text-[10px] font-medium">{formattedRange}</span> */}
        <IconArrowDown fill='none' className="w-[10px] h-[10px] text-[#94a3b8]" />
      </button>

      {showCalendar && (
        <div
          ref={calendarRef}
          className="absolute z-50 mt-2 bg-[#0f172a] border border-[#1e293b] rounded-md shadow-lg"
          style={{ width: calendarWidth ?? 'auto' }}
        >
          <DateRange
            editableDateInputs
            onChange={handleChange}
            moveRangeOnFirstSelection={false}
            ranges={range}
            months={1}
            direction="vertical"
            className="custom-calendar"
          />
        </div>
      )}
    </div>
  );
};
