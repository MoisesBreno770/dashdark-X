import userProfile from '../../assets/images/userProfile.png';
import IconArrowRight from '../../assets/images/icons/arrowRight.svg?react';

export const UserControls = () => {
    return (
        <div className='relative flex items-center justify-between py-5 px-[1.75rem] mt-[-15px]'>
            <div className='flex items-center space-x-2'>
                <img src={userProfile} alt="User Profile" width={34} height={45} className='rounded-full'/>
                <div className='flex flex-col'>
                    <p className='font-medium text-[14px] text-[#FFFFFF]'>John Carter</p>
                    <p className='font-medium text-[12px] text-[#AEB9E1]'>Account settings</p>
                </div>
            </div>
            <IconArrowRight fill='none' className='cursor-pointer mt-[20px]'/>
        </div>
    )
}