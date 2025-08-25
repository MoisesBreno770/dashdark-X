import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';
import { ButtonExport } from './ButtonExport';

const data = [
  {
    name: 'Direct',
    value: 50,
    fill: '#00C2FF'
  },

  {
    name: 'Social',
    value: 50,
    fill: '#0E43FB'
  },

  {
    name: 'Organic',
    value: 80,
    fill: '#CB3CFF'
  },
];

export const WebsiteVisitorsRadialBar = () => {
  return (
    <div className="p-[2rem] flex flex-col gap-[23px] w-full rounded-[12px] bg-[#0B1739]">
      <div className="flex items-center justify-between">
        <p className="font-medium text-[16px] text-[#FFFFFF]">Website visitors</p>
        <ButtonExport />
      </div>
      <div className="w-full h-[209px] relative pt-5 flex justify-center items-center">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            innerRadius="80%"
            outerRadius="105%"
            data={data}
            startAngle={180}
            endAngle={-90}
          >
            <RadialBar dataKey="value" />
          </RadialBarChart>
        </ResponsiveContainer>

        <div className='absolute top-[90px] w-full flex items-center justify-center'>
          <p className='font-semibold text-[28px] text-[#FFFFFF]'>150k</p>
        </div>
      </div>
      <div className='flex flex-col gap-6 w-full'>
        {[...data].reverse().map((web, index) => (
          <div key={index} className='flex items-center justify-between'>
            <div className='flex items-center space-x-[6px]'>
              <div style={{ background: `${web.fill}` }} className='w-[7px] h-[7px] rounded-full'></div>
              <p className='text-[14px]'>{web.name}</p>
            </div>
            <p className='font-medium text-[14px] text-[#FFFFFF]'>{web.value}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};
