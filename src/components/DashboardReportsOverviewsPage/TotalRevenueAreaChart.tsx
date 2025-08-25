import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import IconArrowDiagonalRight from '../../assets/images/icons/arrowDiagonalRight.svg?react';
import { DateRangePicker } from './DateRangePicker';

const data = [
  { name: 'Jan', date: '2024-01-21', revenue: 0, expenses: 25000, growth: 2.3 },
  { name: 'Feb', date: '2024-02-21', revenue: 10000, expenses: 20000, growth: 1.1 },
  { name: 'Mar', date: '2024-03-21', revenue: 30000, expenses: 40000, growth: 3.2 },
  { name: 'Apr', date: '2024-04-21', revenue: 90000, expenses: 90000, growth: 4.5 },
  { name: 'May', date: '2024-05-21', revenue: 95000, expenses: 60000, growth: 6.9 },
  { name: 'Jun', date: '2024-06-21', revenue: 125200, expenses: 50000, growth: 12.5 },
  { name: 'Jul', date: '2024-07-21', revenue: 130000, expenses: 80000, growth: 5.6 },
  { name: 'Aug', date: '2024-08-21', revenue: 160000, expenses: 150000, growth: 7.2 },
  { name: 'Sep', date: '2024-09-21', revenue: 190000, expenses: 130000, growth: 6.1 },
  { name: 'Oct', date: '2024-10-21', revenue: 220000, expenses: 80000, growth: 5.0 },
  { name: 'Nov', date: '2024-11-21', revenue: 240000, expenses: 50000, growth: 4.1 },
  { name: 'Dec', date: '2024-12-21', revenue: 250000, expenses: 70000, growth: 3.8 },
];


const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const { name, revenue, growth } = payload[0].payload;
    const [year, , day] = '2024-12-21'.split('-');

    return (
      <div className="bg-[#0B1739] p-4 rounded-xl shadow-lg flex flex-col gap-2" style={{ boxShadow: `0 -4px 6px rgba(0,0,0,0.1), 4px 0 6px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.1)` }}>
        <div className='flex items-center space-x-2'>
          <p className="text-[16px] text-[#FFFFFF] font-medium">${(revenue / 1000).toFixed(1)}k</p>
          <div className="bg-[#05C168]/20 rounded-[2px] gap-[4px] flex items-center px-1 py-[2px] w-fit">
            <p className='font-medium text-[10px] text-[#14CA74]'>+{growth}%</p>
            <IconArrowDiagonalRight fill='none' className='text-[#14CA74] w-2 h-2' />
          </div>
        </div>

        <p className="font-medium text-[10px]">{`${name} ${day}, ${year}`}</p>
      </div>
    );
  }

  return null;
};

export const TotalRevenueAreaChart = () => {
  return (
    <div className="flex flex-col gap-10 px-[1.75rem] pt-8 pb-2 w-full bg-[#0B1739] h-full rounded-border-total-revenue xl:rounded-tl-xl xl:rounded-bl-xl border-[0.6px] border-[#343B4F]">
      <div className="flex xl:flex-row flex-col xl:justify-between items-start xl:items-center w-full gap-5">
        <div className='flex flex-col gap-2'>
          <p className="text-[14px] text-[#AEB9E1] font-medium">Total revenue</p>
          <div className='flex items-center gap-[6px]'>
            <p className="text-2xl font-semibold text-[#FFFFFF]">$240.8K</p>
            <div className="bg-[#05C168]/20 rounded-[2px] gap-[4px] flex items-center px-1 py-[2px]">
              <p className='font-medium text-[10px] text-[#14CA74]'>24.6%</p>
              <IconArrowDiagonalRight fill='none' className='text-[#14CA74] w-2 h-2' />
            </div>
          </div>
        </div>
        <div className='flex flex-col xl:flex-row items-start xl:items-center gap-5'>
          <div className='flex items-center gap-5'>
            <div className='flex items-center gap-2'>
              <div className='w-[7px] h-[7px] rounded-[80px] bg-[#CB3CFF]'></div>
              <p className='font-medium text-[12px]'>Revenue</p>
            </div>

            <div className='flex items-center gap-2'>
              <div className='w-[7px] h-[7px] rounded-[80px] bg-[#00C2FF]'></div>
              <p className='font-medium text-[12px]'>Expenses</p>
            </div>
          </div>

          <DateRangePicker />
        </div>
      </div>

      <ResponsiveContainer width="100%" height={394}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#575DFF" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#575DFF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#57C3FF" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#57C3FF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} padding={{ left: 5,  }} dy={15} tick={{ fontSize: 12, fill: '#AEB9E1'}}/>
          <YAxis
            stroke="#94a3b8" 
            domain={[0, 250000]} 
            ticks={[0, 25000, 50000, 75000, 100000, 125000, 150000, 175000, 200000, 225000, 250000]} 
            tickMargin={15} 
            tickFormatter={(v) => `${v / 1000}K`} 
            axisLine={false} 
            tickLine={false}
            tick={{ fontSize: 12, fill: '#AEB9E1'}} 
          />
          <Tooltip content={<CustomTooltip />} contentStyle={{ display: 'none'}}/>
          <Area
            type="basis"
            dataKey="revenue"
            name="Revenue"
            stroke="#CB3CFF"
            fillOpacity={1}
            fill="url(#colorRevenue)"
            strokeWidth={3}
            dot={false}
          />
          <Area
            type="basis"
            dataKey="expenses"
            name="Expenses"
            stroke="#00C2FF"
            fillOpacity={1}
            fill="url(#colorExpenses)"
            strokeWidth={3}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
