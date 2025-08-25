declare module 'react-date-range' {
    import { ComponentType } from 'react';

    export interface Range {
        startDate: Date;
        endDate: Date;
        key: string;
    }

    export interface DateRangeProps {
        editableDateInputs?: boolean;
        onChange: (ranges: { selection: Range }) => void;
        moveRangeOnFirstSelection?: boolean;
        ranges: Range[];
        months?: number;
        direction?: 'vertical' | 'horizontal';
        className?: string;
    }

    export const DateRange: ComponentType<DateRangeProps>;
}
