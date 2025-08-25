import { Bar, BarChart, Cell, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import IconArrowDiagonalRight from '../../assets/images/icons/arrowDiagonalRight.svg?react';
import { DateRangePickerAnalytics } from './DateRangePickerAnalytics';

const data = [
    { name: 'Jan', currentClients: 12000, subscribers: 10002, newCustomers: 15000 },
    { name: 'Feb', currentClients: 35000, subscribers: 8000, newCustomers: 20000 },
    { name: 'Mar', currentClients: 44000, subscribers: 20006, newCustomers: 14000 },
    { name: 'Apr', currentClients: 42000, subscribers: 6006, newCustomers: 14000 },
    { name: 'May', currentClients: 15000, subscribers: 6006, newCustomers: 4000 },
    { name: 'Jun', currentClients: 22000, subscribers: 23006, newCustomers: 5000 },
    { name: 'Jul', currentClients: 10000, subscribers: 4006, newCustomers: null },
    { name: 'Aug', currentClients: 46000, subscribers: 5006, newCustomers: 36000 },
    { name: 'Sep', currentClients: 15000, subscribers: 6006, newCustomers: 17000 },
    { name: 'Oct', currentClients: 5000, subscribers: 17006, newCustomers: 23000 },
    { name: 'Nov', currentClients: 13000, subscribers: 17006, newCustomers: 9000 },
    { name: 'Dec', currentClients: 25000, subscribers: 5006, newCustomers: 40000 },
];

export const RevenueByCustomerTypeBarChart = () => {
    return (
        <div className='bg-[#0B1739] rounded-[12px] flex flex-col gap-10 p-[1.5rem]'>
            <div className='flex flex-col gap-1'>
                <p className='font-medium text-[14px]'>Revenue by customer type</p>
                <div className='flex flex-col xl:flex-row xl:items-center gap-5 xl:gap-10'>
                    <div className='flex items-center space-x-[7px]'>
                        <p className='font-semibold text-[24px] text-[#FFFFFF]'>$240.8K</p>

                        <div className='bg-[#05C168]/20 rounded-[2px] gap-[2px] flex items-center justify-end w-[53px] h-[18px] px-1 '>
                            <IconArrowDiagonalRight fill='none' className='text-[#14CA74] w-2 h-2' />
                        </div>
                    </div>

                    <div className='flex flex-col-reverse xl:flex-row xl:items-center gap-4 w-full'>
                        <div className='flex items-center gap-[6px]'>
                            <div className='w-[7px] h-[7px] rounded-[80px] bg-[#CB3CFF]'></div>
                            <p className='font-medium text-[10px]'>Current clients</p>
                        </div>

                        <div className='flex items-center gap-[6px]'>
                            <div className='w-[7px] h-[7px] rounded-[80px] bg-[#0E43FB]'></div>
                            <p className='font-medium text-[10px]'>Subscribers</p>
                        </div>

                        <div className='flex items-center gap-[6px]'>
                            <div className='w-[7px] h-[7px] rounded-[80px] bg-[#00C2FF]'></div>
                            <p className='font-medium text-[10px]'>New customers</p>
                        </div>

                        <div>
                            <DateRangePickerAnalytics />
                        </div>
                    </div>
                </div>
            </div>
            <ResponsiveContainer width="100%" height={311}>
                <BarChart data={data} barSize={30} barCategoryGap={0}>
                    <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} dy={15} tick={{ fontSize: 12, fill: '#AEB9E1' }} />

                    <YAxis
                        stroke="#94a3b8"
                        domain={[0, 100000]}
                        ticks={[0, 20000, 40000, 60000, 80000, 100000]}
                        tickMargin={5}
                        tickFormatter={(v) => `${v / 1000}K`}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#AEB9E1' }}
                    />

                    <Bar dataKey="currentClients" stackId='a' fill="#CB3CFF" barSize={7} radius={[0, 0, 0, 0]} name="CurrentClients" />

                    <Bar dataKey="subscribers" stackId='a' fill="#0E43FB" barSize={7} radius={[0, 0, 0, 0]} name="Subscribers" />

                    <Bar dataKey="newCustomers" stackId='a' fill="#00C2FF" barSize={7}>
                        {
                            data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    radius={index === 0 || index === 1 || index === 4 || index === 6 ? 0 : 2}
                                />
                            ))
                        }
                    </Bar>
                </BarChart>
            </ResponsiveContainer>

        </div>
    )
}