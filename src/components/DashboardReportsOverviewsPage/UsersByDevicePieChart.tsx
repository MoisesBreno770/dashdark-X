import { Cell, Pie, PieChart } from "recharts"

const data = [
    { name: 'Mobile', value: 60 },
    { name: 'Tablet', value: 25 },
    { name: 'Desktop', value: 15 },
];

const COLORS = ['#CB3CFF', '#0038FF', '#00C2FF'];

export const UsersByDevicePieChart = () => {
    const totalUsers = 23648;

    return (
        <div className="bg-[#0B1739] px-8 py-[14px] flex flex-col justify-between gap-1 rounded-xl border-[0.6px] border-[#0B1739] h-full">
            <div className="flex flex-col items-center justify-center w-full mt-[-35px]">
                <PieChart width={250} height={200}>
                    <Pie
                        data={data}
                        startAngle={180}
                        endAngle={0}
                        cx="50%"
                        cy="90%"
                        innerRadius={110}
                        outerRadius={120}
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
                    </Pie>
                </PieChart>
                <div className="flex flex-col gap-[2px] mt-[-80px]">
                    <p className="text-[36px] font-medium text-[#FFFFFF]">{totalUsers.toLocaleString('en-US')}</p>
                    <p className="text-sm text-[#7E89AC] font-medium">Users by device</p>
                </div>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-5 w-full">
                    <div className="flex items-center gap-2">
                        <div className="w-[7px] h-[7px] rounded-[80px] bg-[#CB3CFF]"></div>
                        <p className="text-[14px] font-medium">Desktop users</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-[7px] h-[7px] rounded-[80px] bg-[#0038FF]"></div>
                        <p className="text-[14px] font-medium">Phone app users</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="w-[7px] h-[7px] rounded-[80px] bg-[#00C2FF]"></div>
                        <p className="text-[14px] font-medium">Laptop users</p>
                    </div>
                </div>


                <div className="flex flex-col items-end gap-5 w-fit ml-auto">
                    <p className="text-[14px] font-medium text-[#D9E1FA]">15,624</p>
                    <p className="text-[14px] font-medium text-[#D9E1FA]">5, 546</p>
                    <p className="text-[14px] font-medium text-[#D9E1FA] self-end">2,478</p>
                </div>
            </div>
        </div>
    );
}