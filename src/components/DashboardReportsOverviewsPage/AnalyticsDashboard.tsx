import IconPageViews from '../../assets/images/icons/pageViews.svg?react';
import IconUsers from '../../assets/images/icons/users.svg?react';
import IconNewSignUps from '../../assets/images/icons/newSignUps.svg?react';
import IconSubscriptions from '../../assets/images/icons/features.svg?react';
import IconArrowDiagonalRight from '../../assets/images/icons/arrowDiagonalRight.svg?react';
import IconArrowDownDiagonalRight from '../../assets/images/icons/arrowDownDiagonalRight.svg?react';
import IconDots from '../../assets/images/icons/dots.svg?react';

import type { SVGProps } from 'react';

type ArrayAnalytics = {
    icon: React.FC<SVGProps<SVGSVGElement>>;
    label: string;
    value: string;
    conversionRate: string;
    evolution: boolean;
}

export const AnalyticsDashboard = () => {
    const analytics: ArrayAnalytics[] = [
        {
            icon: IconPageViews,
            label: 'Pageviews',
            value: '50.8K',
            conversionRate: '28.4',
            evolution: true,
        },

        {
            icon: IconUsers,
            label: 'Monthly users',
            value: '23.6K',
            conversionRate: '12.6',
            evolution: false,

        },

        {
            icon: IconNewSignUps,
            label: 'New sign ups',
            value: '756',
            conversionRate: '3.1',
            evolution: true,

        },

        {
            icon: IconSubscriptions,
            label: 'Subscriptions',
            value: '2.3K',
            conversionRate: '11.3',
            evolution: true,

        }
    ];

    return (
        <section className="w-full grid xl:grid-cols-4 xl:grid-rows-1 grid-rows-1 grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-8 sm:gap-x-20 xl:gap-[30px]">
            {analytics.map((analytic, index) => (
                <article key={index} className='bg-[#0B1739] border-[0.6px] border-[#343B4F] p-[1rem] rounded-[8px] flex flex-col gap-3'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center space-x-1'>
                            <analytic.icon />
                            <p className='font-medium text-[12px]'>{analytic.label}</p>
                        </div>
                        <IconDots className='cursor-pointer'/>
                    </div>
                    <div className='flex items-center space-x-1'>
                        <div className=''>
                            <p className='font-semibold text-[24px] text-[#FFFFFF]'>{analytic.value}</p>

                        </div>
                        {analytic.evolution ? (
                            <div className='bg-[#05C168]/20 rounded-[2px] gap-[2px] flex items-center px-1 py-[2px]'>
                                <p className='font-medium text-[10px] text-[#14CA74]'>{analytic.conversionRate}%</p>
                                <IconArrowDiagonalRight fill='none' className='text-[#14CA74] w-2 h-2'/>
                            </div>
                        ) : (
                            <div className='bg-[#FF5A65]/20 rounded-[2px] gap-[2px] flex items-center px-1 py-[2px]'>
                                <p className='font-medium text-[10px] text-[#FF5A65]'>{analytic.conversionRate}%</p>
                                <IconArrowDownDiagonalRight fill='none' className='text-[#FF5A65] w-2 h-2'/>
                            </div>
                        )}
                    </div>
                </article>
            ))}
        </section>
    )
}