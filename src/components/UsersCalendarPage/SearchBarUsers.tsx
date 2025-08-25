import { useState } from 'react';
import IconSearch from '../../assets/images/icons/searchPeople.svg?react';
import { peopleSearchBar } from '@/data/people';

export const SearchBarUsers = () => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <div className='flex flex-col gap-5'>
            <div className="flex items-center bg-[#0A1330] justify-between rounded-[10px] space-x-[6px] px-3 py-[0.7rem] w-full">
                <input
                    type="text"
                    placeholder='Search'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className='w-full outline-none bg-transparent placeholder-[#FFFFFF] text-[#FFFFFF] text-[14px]'
                />
                <IconSearch className='cursor-pointer' width={16} height={16} />
            </div>

            {searchQuery.length > 0 && peopleSearchBar.some((person) =>
                person.name.toLowerCase().includes(searchQuery.toLowerCase())
            ) && (
                    <div className="flex flex-col gap-5 pl-3">
                        {peopleSearchBar
                            .filter((person) =>
                                person.name.toLowerCase().includes(searchQuery.toLowerCase())
                            )
                            .map((user, index) => (
                                <div key={index} className="flex items-center gap-[10px]">
                                    <img
                                        src={user.img}
                                        alt={user.name}
                                        className="w-8 h-8 rounded-full"
                                    />
                                    <div className='flex flex-col'>
                                        <p className='text-[12px] text-[#FFFFFF]'>{user.name}</p>
                                        <p className='text-[12px] text-[#AEB9E1]'>{user.email}</p>
                                    </div>
                                </div>
                            ))}
                    </div>
                )}

        </div>
    )
}