import IconArrowDown from '../../assets/images/icons/arrowDownFeatures.svg?react';
import IconArrowLargeFeatures from '../../assets/images/icons/arrowDownFeatures.svg?react';

interface ButtonDefaultProps {
    title: string;
    bgColor: string;
    iconDown?: boolean;
    iconDownLarge?: boolean;
    paddingX: string;
    fontSizeLabel: string;
    gap?: string;
    borderRadius: string;
    large: string;
    heightLarge: string;
}

export const ButtonInfinite: React.FC<ButtonDefaultProps> = ({ title, bgColor, iconDown, iconDownLarge, paddingX, fontSizeLabel, gap, borderRadius, large, heightLarge }) => {
    return (
        <>
            <button 
                style={{ 
                    background: `${bgColor}`, width: `${large}`, height: `${heightLarge}`, padding: `${paddingX}`, gap: `${gap ? gap : 0}`, borderRadius: `${borderRadius}`
                }} 
                className={`cursor-pointer outline-none flex items-center justify-center rounded-[4px] h-[30px]`}>
                    <span
                        style={{ fontSize: `${fontSizeLabel}`}} 
                        className='font-medium text-[10px] text-[#FFFFFF]'>
                            {title}
                    </span>
                    {iconDown ? (
                        <IconArrowDown fill='none'/>
                    ): null}

                    {iconDownLarge ? (
                        <IconArrowLargeFeatures/>
                    ): null}
            </button>
        </>
    )
}
