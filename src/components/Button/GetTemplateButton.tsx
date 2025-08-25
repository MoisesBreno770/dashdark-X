import IconArrowRightButton from '../../assets/images/icons/arrowRightButton.svg?react';

export const GetTemplateButton = () => {
    return (
        <article className='px-[1.75rem] pt-[1rem]'>
            <button style={{
                background: 'linear-gradient(to right, #CB3CFF 20%, #7F25FB 68%)',
            }} className='cursor-pointer flex items-center justify-center space-x-3 text-[#FFFFFF] rounded-[4px] w-full h-[46px]'>
                <span className='font-medium text-[16px]'>Get Template</span>
                <IconArrowRightButton fill='none' className='text-[#FFFFFF]' />
            </button>
        </article>
    )
}