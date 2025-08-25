import IconArrowDiagonalRight from '../../assets/images/icons/arrowDiagonalRight.svg?react';
import IconSales from '../../assets/images/icons/sales.svg?react';
import { Bar, BarChart, ResponsiveContainer } from "recharts";

const data = [
    { name: 'Monday', revenue: 14000, expenses: 12500 },
    { name: 'Tuesday', revenue: 17000, expenses: 11500 },
    { name: 'Wednesday', revenue: 6000, expenses: 25000 },
    { name: 'Thursday', revenue: 15500, expenses: 6500 },
    { name: 'Friday', revenue: 12000, expenses: 11000 },
    { name: 'Saturday', revenue: 16500, expenses: 13500 },
    { name: 'Monday', revenue: 14000, expenses: 12500 },
    { name: 'Tuesday', revenue: 17000, expenses: 11500 },
    { name: 'Wednesday', revenue: 6000, expenses: 25000 },
    { name: 'Thursday', revenue: 15500, expenses: 6500 },
    { name: 'Friday', revenue: 12000, expenses: 11000 },
    { name: 'Saturday', revenue: 16500, expenses: 13500 },
    { name: 'Monday', revenue: 14000, expenses: 12500 },
    { name: 'Tuesday', revenue: 17000, expenses: 11500 },
    { name: 'Wednesday', revenue: 6000, expenses: 25000 },
    { name: 'Thursday', revenue: 15500, expenses: 6500 },
    { name: 'Friday', revenue: 12000, expenses: 11000 },
    { name: 'Saturday', revenue: 16500, expenses: 13500 },
    { name: 'Monday', revenue: 14000, expenses: 12500 },
    { name: 'Tuesday', revenue: 17000, expenses: 11500 },
    { name: 'Wednesday', revenue: 6000, expenses: 25000 },
    { name: 'Thursday', revenue: 15500, expenses: 6500 },
    { name: 'Friday', revenue: 12000, expenses: 11000 },
    { name: 'Saturday', revenue: 16500, expenses: 13500 },
    { name: 'Friday', revenue: 12000, expenses: 11000 },
    { name: 'Saturday', revenue: 16500, expenses: 13500 }, 
];

export const TotalProfitBarChart = () => { 
    return (
        <div className="px-[1.75rem] flex flex-col gap-10 pt-8 pb-3 bg-[#0B1739] border-page xl:border-t-[0.6px] xl:border-r-[0.6px] xl:border-b-[0.6px] border-[#343B4F] xl:rounded-tr-xl">
            <div className='flex flex-col gap-2'>
                <div className='flex items-center space-x-1'>
                    <IconSales />
                    <p className="text-[14px] text-[#AEB9E1] font-medium">Total profit</p>
                </div>
                <div className='flex items-center gap-[6px]'>
                    <p className="text-2xl font-semibold text-[#FFFFFF]">$144.6K</p>
                    <div className="bg-[#05C168]/20 rounded-[2px] gap-[4px] flex items-center px-1 py-[2px]">
                        <p className='font-medium text-[10px] text-[#14CA74]'>28.5%</p>
                        <IconArrowDiagonalRight fill='none' className='text-[#14CA74] w-2 h-2' />
                    </div>
                </div>
            </div>
            <ResponsiveContainer width="100%" height={75}>
                <BarChart data={data} barSize={30} barCategoryGap={400}>
                    <Bar dataKey="revenue" stackId='a' fill="#CB3CFF" barSize={4} radius={[2, 2, 2, 2]} name="revenue" />
                    <Bar dataKey="expenses" stackId='b' fill="#00C2FF" barSize={4} radius={[2, 2, 2, 2]} name="expenses" />
                </BarChart>
            </ResponsiveContainer>
            <div className='flex items-center justify-between mt-[-40px]'>
                <p className='text-[8px] font-medium'>12AM</p>
                <p className='text-[8px] font-medium'>8AM</p>
                <p className='text-[8px] font-medium'>4PM</p>
                <p className='text-[8px] font-medium'>11PM</p>
            </div>

            <div className='flex items-center justify-between'>
                <p className='text-[12px]'>Last 12 months</p>
                <p className='text-[12px] text-[#CB3CFF]'>View report</p>
            </div>
        </div>
    )
}