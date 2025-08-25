import IconClockTask from '../../assets/images/icons/clockTask.svg?react';
import IconArrowDiagonalRight from '../../assets/images/icons/arrowDiagonalRight.svg?react';
import { DateRangePickerAnalytics } from "./DateRangePickerAnalytics"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

type DataPoint = {
  date: string;
  value: number;
};

const data: DataPoint[] = [
  { date: 'Jan 1', value: 0 },
  { date: 'Jan 5', value: 100 },
  { date: 'Jan 10', value: 50 },
  { date: 'Jan 8', value: 80 },
  { date: 'Jan 13', value: 200 },
  { date: 'Jan 20', value: 200 },
  { date: 'Jan 16', value: 300 },
  { date: 'Jan 26', value: 300 },
  { date: 'Jan 28', value: 350 },
  { date: 'Jan 24', value: 200 },
  { date: 'Jan 30', value: 150 },
  { date: 'Jan 31', value: 200 },
  { date: 'Jan 31', value: 220 },
  { date: 'Feb 3', value: 260 },
  { date: 'Feb 5', value: 180 },
  { date: 'Feb 1', value: 150 },
  { date: 'Feb 7', value: 120 },
];

export const CompletedTasksOverTimeAreaChart = () => {

    return (
        <div className="p-8 flex flex-col w-full gap-10">
            <div className='flex flex-col xl:flex-row xl:items-center justify-between gap-2 xl:gap-0'>
                <div className='flex flex-col gap-1'>
                    <div className='flex items-center gap-[6px]'>
                        <IconClockTask />
                        <p className='font-medium text-[12px]'>Completed tasks over time</p>
                    </div>
                    <div className='flex items-center space-x-[7px]'>
                        <p className='font-semibold text-[24px] text-[#FFFFFF]'>257</p>

                        <div className='bg-[#05C168]/20 rounded-[2px] gap-[2px] flex items-center justify-end w-[53px] h-[18px] px-1 '>
                            <IconArrowDiagonalRight fill='none' className='text-[#14CA74] w-2 h-2' />
                        </div>
                    </div>
                </div>

                <div>
                    <DateRangePickerAnalytics />
                </div>
            </div>

            <div>
                <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#57C3FF" stopOpacity={0.2} />
                                <stop offset="100%" stopColor="#57C3FF" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="date" stroke="#ccc" axisLine={false} interval={2} tickLine={false} tick={{ fontSize: 12, fill: '#AEB9E1' }} />
                        <YAxis domain={[0, 500]} ticks={[0, 100, 200, 300, 400, 500]} tickMargin={30} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#AEB9E1' }}/>
                        <Tooltip cursor={false} contentStyle={{ background: '#081028' }} />
                        <Area
                            type="linear"
                            dataKey="value"
                            stroke="#00d8ff"
                            fillOpacity={1}
                            fill="url(#areaGradient)"
                            strokeWidth={2}
                            dot={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
