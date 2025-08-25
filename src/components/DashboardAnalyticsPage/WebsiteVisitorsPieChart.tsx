import { Cell, Label, Pie, PieChart, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Sell', value: 400 },
    { name: 'Distribute', value: 300 },
    { name: 'Return', value: 300 },
    { name: 'Others', value: 50 }
];

const COLORS = ['#CB3CFF', '#0038FF', '#00C2FF', '#9A91FB'];

export const WebsiteVisitorsPieChart = () => {
    return (
        <div className="px-[2rem] pt-[2rem] pb-[20px] flex flex-col gap-[23px] w-full rounded-[12px] bg-[#0B1739] h-full">
            <p className="font-medium text-[16px] text-[#FFFFFF]">Website Visitors</p>
            <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                    <Pie
                        data={data}
                        startAngle={180}
                        endAngle={0}
                        cx="50%"
                        cy="55%"
                        innerRadius={100}
                        outerRadius={110}
                        dataKey="value"
                        paddingAngle={0}
                        isAnimationActive={false}
                        activeIndex={-1}
                    >
                        {data.map((_, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                                stroke="none"
                            />
                        ))}
                        <Label
                            position="center"
                            dy={-40}
                            value="80%"
                            fill="#FFFFFF"
                            fontSize={32}
                            fontWeight={600}
                        />
                        <Label
                            position="center"
                            value="Transactions"
                            fontSize={12}
                        />
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

            <div className='flex items-center justify-around mt-[-100px]'>
                <div className='flex items-center gap-[6px]'>
                    <div className='w-[7px] h-[7px] bg-[#CB3CFF] rounded-full'></div>
                    <p className='text-[14px]'>Sell</p>
                </div>

                <div className='flex items-center gap-[6px]'>
                    <div className='w-[7px] h-[7px] bg-[#0038FF] rounded-full'></div>
                    <p className='text-[14px]'>Distribute</p>
                </div>

                <div className='flex items-center gap-[6px]'>
                    <div className='w-[7px] h-[7px] bg-[#00C2FF] rounded-full'></div>
                    <p className='text-[14px]'>Return</p>
                </div>
            </div>
        </div>
    );
};
