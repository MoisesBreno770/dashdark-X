import IconArrowDownButtonCreate from '../../assets/images/icons/arrowDownButtonCreate.svg?react';

export const ButtonCreate = () => {
    return (
        <button className='cursor-pointer outline-none w-[92px] h-[30px] flex items-center justify-end px-4 rounded-[4px] bg-[#CB3CFF]'>
            <IconArrowDownButtonCreate fill='none' className='text-[#FFFFFF]'/>
        </button>
    )
}