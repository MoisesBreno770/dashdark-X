import { Line, LineChart, ResponsiveContainer, Tooltip, YAxis } from 'recharts';
import IconArrowDiagonalRight from '../../assets/images/icons/arrowDiagonalRight.svg?react';
import IconClock from '../../assets/images/icons/clock.svg?react';

const data = [
    { hour: '12 AM', revenue: 0 },
    { hour: '8 AM', revenue: 30 },
    { hour: '4 AM', revenue: 100 },
    { hour: '11 AM', revenue: 40 },
    { hour: '4 AM', revenue: 120 },
    { hour: '8 AM', revenue: 50 },
    { hour: '4 AM', revenue: 20 },
    { hour: '12 AM', revenue: 80 },
    { hour: '8 AM', revenue: 250 },
    { hour: '4 AM', revenue: 20 },
    { hour: '11 AM', revenue: 20 },
    { hour: '4 AM', revenue: 90 },
    { hour: '8 AM', revenue: 30 },
    { hour: '4 AM', revenue: 10 },
];

export const TotalSessionsLineChart = () => {
    return (
        <div className="px-[1.75rem] flex flex-col gap-10 pt-4 pb-2 bg-[#0B1739] border-page xl:border-r-[0.6px] xl:border-b-[0.6px] border-[#343B4F] xl:rounded-br-xl">
            <div className='flex flex-col gap-2'>
                <div className='flex items-center space-x-1'>
                    <IconClock />
                    <p className="text-[14px] text-[#AEB9E1] font-medium">Total sessions</p>
                </div>
                <div className='flex items-center gap-[6px]'>
                    <p className="text-2xl font-semibold text-[#FFFFFF]">400</p>
                    <div className="bg-[#05C168]/20 rounded-[2px] gap-[4px] flex items-center px-1 py-[2px]">
                        <p className='font-medium text-[10px] text-[#14CA74]'>16.8%</p>
                        <IconArrowDiagonalRight fill='none' className='text-[#14CA74] w-2 h-2' />
                    </div>
                </div>
            </div>

            <div className='ml-[-30px]'>
                <ResponsiveContainer width='100%' height={103}>
                    <LineChart
                        data={data}
                    >
                        <YAxis ticks={[0, 100, 200, 300, 400, 500]} domain={[0, 500]} tickMargin={5} minTickGap={-8} axisLine={false} tickLine={false} tickCount={0} interval="preserveStartEnd" allowDataOverflow={true} tick={{ fontSize: 8, fill: '#AEB9E1' }} />
                        <Line type="linear" dataKey="revenue" stroke="#CB3CFF" strokeWidth={1.2} fill="#CB3CFF" dot={false} />
                        <Tooltip
                            contentStyle={{
                                background: '#081028',
                            }}
                        />

                    </LineChart>
                </ResponsiveContainer>
            </div>
            <div className='font-medium text-[8px] pl-10 flex items-center justify-between mt-[-40px]'>
                <p>12 AM</p>
                <p>8 AM</p>
                <p>4 PM</p>
                <p>11 PM</p>
            </div>

            <div className='flex items-center justify-between mt-[-13px]'>
                <div className='flex items-center gap-[4px]'>
                    <div className="bg-[#05C168]/20 rounded-[2px] gap-[4px] flex items-center h-[18px] px-[6px] w-fit">
                        <div className='bg-[#14CA74] w-[3px] h-[3px] rounded-full'></div>
                        <p className='font-medium text-[10px] text-[#14CA74]'>Live</p>
                    </div>
                    <p className='font-medium text-[12px] text-[#7E89AC]'>10k vistors</p>
                </div>

                <p className='font-medium text-[12px] text-[#CB3CFF]'>View report</p>
            </div>
        </div>
    );
};