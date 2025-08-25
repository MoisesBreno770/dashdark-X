import IconSaveProducts from '../../assets/images/icons/saveProducts.svg?react';
import IconStackProducts from '../../assets/images/icons/stackProducts.svg?react';
import IconSaleProducts from '../../assets/images/icons/saleProducts.svg?react';
import IconAverageProducts from '../../assets/images/icons/averageRevenue.svg?react';
import IconArrowDiagonalRight from '../../assets/images/icons/arrowDiagonalRight.svg?react';
import IconArrowDownDiagonalRight from '../../assets/images/icons/arrowDownDiagonalRight.svg?react';
import IconDots from '../../assets/images/icons/dots.svg?react';

import type { SVGProps } from 'react';

type ArrayAnalyticsProducts = {
    icon: React.FC<SVGProps<SVGSVGElement>>;
    label: string;
    value: string;
    conversionRate: string;
    evolution: boolean;
}

export const AnalyticsPageDashboard = () => {
    const analyticsProducts: ArrayAnalyticsProducts[] = [
        {
            icon: IconSaveProducts,
            label: 'Save Products',
            value: '50.8K',
            conversionRate: '',
            evolution: true,
        },

        {
            icon: IconStackProducts,
            label: 'Stack Products',
            value: '23.6K',
            conversionRate: '',
            evolution: false,

        },

        {
            icon: IconSaleProducts,
            label: 'Sale Products',
            value: '756',
            conversionRate: '',
            evolution: true,

        },

        {
            icon: IconAverageProducts,
            label: 'Average Products',
            value: '2.3K',
            conversionRate: '',
            evolution: true,

        }
    ];

    return (
        <section className="w-full grid xl:grid-cols-4 xl:grid-rows-1 grid-rows-1 grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-8 sm:gap-x-20 xl:gap-[30px]">
            {analyticsProducts.map((analytic, index) => (
                <article key={index} className='bg-[#0B1739] p-[1rem] rounded-[8px] flex flex-col gap-3'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center space-x-1'>
                            <analytic.icon />
                            <p className='font-medium text-[12px]'>{analytic.label}</p>
                        </div>
                        <IconDots className='cursor-pointer'/>
                    </div>
                    <div className='flex items-center space-x-[7px]'>
                        <div className=''>
                            <p className='font-semibold text-[24px] text-[#FFFFFF]'>{analytic.value}</p>

                        </div>
                        {analytic.evolution ? (
                            <div className='bg-[#05C168]/20 rounded-[2px] gap-[2px] flex items-center justify-end w-[53px] h-[18px] px-1 '>
                                <IconArrowDiagonalRight fill='none' className='text-[#14CA74] w-2 h-2'/>
                            </div>
                        ) : (
                            <div className='bg-[#FF5A65]/20 rounded-[2px] gap-[2px] flex items-center justify-end w-[53px] h-[18px] px-1 '>
                                <IconArrowDownDiagonalRight fill='none' className='text-[#FF5A65] w-2 h-2'/>
                            </div>
                        )}
                    </div>
                </article>
            ))}
        </section>
    )
}