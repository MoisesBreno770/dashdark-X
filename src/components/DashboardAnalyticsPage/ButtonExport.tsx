import IconArrowDownButton from '../../assets/images/icons/arrowDownButton.svg?react';

export const ButtonExport = () => {
    return (
        <button className='cursor-pointer outline-none w-[92px] h-[30px] px-4 flex items-center justify-end rounded-[4px] bg-[#0A1330]'>
            <span className='font-medium text-[12px] text-[#FFFFFF]'></span>
            <IconArrowDownButton />
        </button>
    )
}

