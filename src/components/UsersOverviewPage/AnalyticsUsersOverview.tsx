import IconTotalUsers from '../../assets/images/icons/totalUsers.svg?react';
import IconNewUsers from '../../assets/images/icons/newUsers.svg?react';
import IconTopUsers from '../../assets/images/icons/topUsers.svg?react';
import IconOtherUsers from '../../assets/images/icons/otherUsers.svg?react';
import IconDotsVertical from '../../assets/images/icons/dotsVertical.svg?react';

import type { SVGProps } from 'react';

type ArrayUsersOverview = {
    icon: React.FC<SVGProps<SVGSVGElement>>;
    label: string;
    value: string;
}

export const AnalyticsUserOverview = () => {
    const usersOverview: ArrayUsersOverview[] = [
        {
            icon: IconTotalUsers,
            label: 'Total Users',
            value: '250',
        },

        {
            icon: IconNewUsers,
            label: 'New Users',
            value: '15',
        },

        {
            icon: IconTopUsers,
            label: 'Top Users',
            value: '200',
        },

        {
            icon: IconOtherUsers,
            label: 'Other Users',
            value: '35',
        }
    ];

    return (
        <section className="w-full pt-[1rem] grid xl:grid-cols-4 xl:grid-rows-1 grid-rows-1 grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-8 sm:gap-x-20 xl:gap-[30px]">
            {usersOverview.map((users, index) => (
                <article key={index} className='bg-[#0B1739] px-[1rem] py-[18.5px] rounded-[8px] flex flex-col gap-3 border-[0.6px] border-[#343B4F]'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center space-x-3'>
                            <users.icon />
                            <div className='flex flex-col'>
                                <p className='font-medium text-[16px] text-[#FFFFFF]'>{users.label}</p>
                                <p className='text-[12px]'>{users.value}</p>
                            </div>
                        </div>
                        <IconDotsVertical className='cursor-pointer' />
                    </div>

                </article>
            ))}
        </section>
    )
}