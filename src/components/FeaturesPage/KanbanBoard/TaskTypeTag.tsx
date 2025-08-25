import IconDevelopment from '../../../assets/images/icons/development.svg?react';
import IconDesign from '../../../assets/images/icons/design.svg?react';
import IconMarketing from '../../../assets/images/icons/marketing.svg?react';

interface TaskTypeProps {
    taskType: string;
}

export const TaskTypeTag = ({ taskType }: TaskTypeProps) => {
    return (
        <>
            {taskType === 'Development' ? (
                <div className='px-[6px] py-[3px] flex items-center gap-[3px] h-[20px] border-[0.6px] border-[#57C3FF]/20 bg-[#57C3FF]/20 rounded-[2px]'>
                    <IconDevelopment />
                    <span className='font-medium text-[10px] text-[#FFFFFF]'>{taskType}</span>
                </div>
            ) : taskType === 'Design' ? (
                <div className='px-[6px] py-[3px] flex items-center gap-[3px] h-[20px] border-[0.6px] border-[#575DFF]/20 bg-[#575DFF]/20 rounded-[2px]'>
                    <IconDesign />
                    <span className='font-medium text-[10px] text-[#FFFFFF]'>{taskType}</span>
                </div>
            ) : (
                <div className='px-[6px] py-[3px] flex items-center gap-[3px] h-[20px] border-[0.6px] border-[#1D88FE]/20 bg-[#1D88FE]/20 rounded-[2px]'>
                    <IconMarketing />
                    <span className='font-medium text-[10px] text-[#FFFFFF]'>{taskType}</span>
                </div>
            )}

        </>
    )
}