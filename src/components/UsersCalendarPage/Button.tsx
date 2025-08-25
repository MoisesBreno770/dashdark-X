import IconAddMoreSchedule from '../../assets/images/icons/ic-plus.svg?react';

interface ButtonDefaultProps {
    title: string;
}

export const Button: React.FC<ButtonDefaultProps> = ({ title }) => {
    return (
        <>
            <button
                style={{ background: 'linear-gradient(to right, #CB3CFF 20%, #7F25FB 68%)', }} 
                className={`cursor-pointer outline-none flex items-center justify-center gap-[6px] rounded-[10px] py-[12px] h-[42px] w-full`}>
                    <IconAddMoreSchedule />
                    <span
                        className='font-medium text-[14px] text-[#FFFFFF]' style={{ fontFamily: 'DM Sans, sans-serif'}}>
                            {title}
                    </span>
            </button>
        </>
    )
}
