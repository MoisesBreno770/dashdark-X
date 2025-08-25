import { useState } from "react";
import { DayPicker } from "react-day-picker";
import IconArrowLeftCalendar from '../../assets/images/icons/arrowLeftCalendar.svg?react';
import IconArrowRightCalendar from '../../assets/images/icons/arrowRightCalendar.svg?react';
import { enUS } from 'date-fns/locale';
import { format } from 'date-fns';

export const DayPickerCalendar = () => {
  const [selected, setSelected] = useState<Date>();

  const CustomPrevious = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button {...props} className="p-1 cursor-pointer">
      <IconArrowLeftCalendar />
    </button>
  );

  const CustomNext = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button {...props} className="p-1 cursor-pointer">
      <IconArrowRightCalendar />
    </button>
  );

  const customLocale = {
    ...enUS,
    options: {
      ...enUS.options,
      weekStartsOn: 0,
    },
    localize: {
      ...enUS.localize,
      day: (n: number, options?: any) => {
        const shortDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
        return shortDays[n];
      },
    },
  };

  const formatCaption = (date: Date) => {
    return format(date, 'MMMM dd, yyyy');

  };

  return (
    <DayPicker
      mode="single"
      selected={selected}
      onSelect={setSelected}
      formatters={{
        formatCaption,
      }}
      locale={customLocale}
      showOutsideDays
      className="!text-[12px] text-[#FFFFFF]"
      weekStartsOn={0}
      components={{
        PreviousMonthButton: CustomPrevious,
        NextMonthButton: CustomNext,
      }}
    />
  );
};
