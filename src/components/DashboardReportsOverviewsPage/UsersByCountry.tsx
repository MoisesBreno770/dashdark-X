import IconArrowDiagonalRight from '../../assets/images/icons/arrowDiagonalRight.svg?react';
import IconArrowDownButton from '../../assets/images/icons/arrowDownButton.svg?react';

const data  = [
    {country: 'United States', color: '#CB3CFF', percentageUsers: 30},
    {country: 'United Kingdom', color: '#7E89AC', percentageUsers: 20},
    {country: 'Canada', color: '#9A91FB', percentageUsers: 20},
    {country: 'Australia', color: '#00C2FF', percentageUsers: 15},
    {country: 'Spain', color: '#D9E1FA', percentageUsers: 15},
]
export const UsersByCountry = () => {
    return (
        <div className="flex flex-col pt-4 px-[1.75rem] w-full gap-5">
            <div className='flex flex-col gap-2'>
                <p className='font-medium text-[16px] text-[#FFFFFF]'>Users by country</p>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-1'>
                        <p className="text-2xl font-semibold text-[#FFFFFF]">12.4 K</p>
                        <div className="bg-[#05C168]/20 rounded-[2px] gap-[4px] flex items-center px-1 py-[2px] w-fit">
                            <p className='font-medium text-[10px] text-[#14CA74]'>28.5%</p>
                            <IconArrowDiagonalRight fill='none' className='text-[#14CA74] w-2 h-2' />
                        </div>
                    </div>
                    <button className='cursor-pointer outline-none p-[8px] flex items-center justify-center space-x-2 rounded-[4px] bg-[#0A1330]'>
                        <span className='font-medium text-[12px] text-[#FFFFFF]'>Export</span>
                        <IconArrowDownButton />
                    </button>
                </div>
            </div>

            <div className='flex flex-col gap-5'>
                {data.map((country, index) => (
                    <div key={index} className='flex items-center justify-between'>
                        <div className='flex flex-col gap-1 w-full'>
                            <p className='text-[12px]'>{country.country}</p>
                            <div className='w-full'>
                                <div 
                                    style={{background: `${country.color}`, width: `${country.percentageUsers}%`}}
                                    className='rounded-[0.8px] h-[4px]'
                                    >
                                </div>
                            </div>
                        </div>
                        <p className='text-[12px] self-end'>{country.percentageUsers}%</p>
                    </div>
                ))}
            </div>
        </div>
    )
}