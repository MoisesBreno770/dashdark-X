import IconArrowDownButton from '../../assets/images/icons/arrowDownButton.svg?react';

export const ButtonsControl = () => {
    return (
        <article className='flex items-center space-x-3 justify-between xl:justify-start w-full xl:w-auto'>
            <button className='cursor-pointer outline-none p-[8px] flex items-center justify-center space-x-1 rounded-[4px] bg-[#0A1330]'>
                <span className='font-medium text-[12px] text-[#FFFFFF]'>Export data</span>
                <IconArrowDownButton/>
            </button>
            <button className='cursor-pointer outline-none p-[8px] flex items-center justify-center space-x-1 rounded-[4px] bg-[#CB3CFF]'>
                <span className='font-medium text-[12px] text-[#FFFFFF]'>Create Report</span>
            </button>
        </article>
    )
}