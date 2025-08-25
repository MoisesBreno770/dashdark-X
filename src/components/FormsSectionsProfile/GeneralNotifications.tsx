import IconHelpCenter from '../../assets/images/icons/helpCenter.svg?react';
import IconDevicePhone from '../../assets/images/icons/devicePhone.svg?react';
import IconMail from '../../assets/images/icons/mail.svg?react';
import { useState } from 'react';

const data = [
    { id: '1', label: 'I’m mentioned in a message', helpCenter: 'Sei la' },
    { id: '2', label: 'Someone replies to any message', helpCenter: 'Sei la' },
    { id: '3', label: 'I’m assigned a task', helpCenter: 'Sei la' },
    { id: '4', label: 'A task is overdue', helpCenter: 'Sei la' },
    { id: '5', label: 'Daily summary', helpCenter: 'Sei la' },
    { id: '6', label: 'Weekly summary', helpCenter: 'Sei la' },
    { id: '7', label: 'Monthly summary', helpCenter: 'Sei la' },
    { id: '8', label: 'Annually summary', helpCenter: 'Sei la' },
]

export const GeneralNotifications = () => {
    const [billingCycle, setBillingCycle] = useState<Record<string, string>>({
        '1': 'devicePhone',
        '2': 'devicePhone',
        '3': 'devicePhone',
        '4': 'devicePhone',
        '5': 'devicePhone',
        '6': 'devicePhone',
        '7': 'devicePhone',
        '8': 'devicePhone',
    });

    const handleBillingCycleChange = (id: string, value: string) => {
        setBillingCycle(prevState => ({
            ...prevState,
            [id]: value,
        }));
    };

    return (
        <div className='flex flex-col gap-10'>
            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                    <p className="text-[16px] font-medium text-[#FFFFFF]">General Notifications</p>
                    <p className="text-[14px] font-medium">
                        Lorem ipsum dolor sit amet consectetur adipiscing.
                    </p>
                </div>

                <div className="bg-[#0B1739] flex flex-col gap-5 py-6 px-8 border-[0.6px] rounded-sm border-[#343B4F]">
                    {data.slice(0, 4).map((value) => (
                        <div key={value.id} className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                            <div className='flex items-center gap-2'>
                                <span className="font-medium text-[12px] text-[#FFFFFF]">{value.label}</span>
                                <IconHelpCenter className='cursor-pointer'/>
                            </div>

                            <div className="flex xl:items-center xl:justify-center ">
                                <button
                                    className={`flex justify-center w-[74px] h-[30px] items-center gap-1  rounded-[4px] cursor-pointer transition ${billingCycle[value.id] === 'devicePhone' ? 'bg-[#CB3CFF] text-[#FFFFFF]' : 'bg-[#0A1330] text-[#AEB9E1]'} `}
                                    onClick={() => handleBillingCycleChange(value.id, 'devicePhone')}
                                >
                                    <IconDevicePhone fill='none' className={`${billingCycle[value.id] === 'devicePhone' ? 'text-[#FFFFFF]' : 'text-[#AEB9E1]'}`}/>
                                    <span className='font-medium text-[12px]'>In-app</span>
                                </button>
                                <button
                                    className={`flex justify-center w-[69px] h-[30px] items-center gap-1  rounded-[4px] cursor-pointer transition ${billingCycle[value.id] === 'mail' ? 'bg-[#CB3CFF] text-[#FFFFFF]' : 'bg-[#0A1330] text-[#AEB9E1]'} `}
                                    onClick={() => handleBillingCycleChange(value.id, 'mail')}
                                >
                                    <IconMail fill='none' className={`${billingCycle[value.id] === 'mail' ? 'text-[#FFFFFF]' : 'text-[#AEB9E1]'}`}/>
                                    <span className='font-medium text-[12px]'>Email</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                    <p className="text-[16px] font-medium text-[#FFFFFF]">Summary Notifications</p>
                    <p className="text-[14px] font-medium">
                        Lorem ipsum dolor sit amet consectetur adipiscing.
                    </p>
                </div>

                <div className="bg-[#0B1739] flex flex-col gap-5 py-6 px-8 border-[0.6px] rounded-sm border-[#343B4F]">
                    {data.slice(4).map((value) => (
                        <div key={value.id} className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                            <div className='flex items-center gap-2'>
                                <span className="font-medium text-[12px] text-[#FFFFFF]">{value.label}</span>
                                <IconHelpCenter className='cursor-pointer'/>
                            </div>

                            <div className="flex xl:items-center xl:justify-center ">
                                <button
                                    className={`flex justify-center w-[74px] h-[30px] items-center gap-1  rounded-[4px] cursor-pointer transition ${billingCycle[value.id] === 'devicePhone' ? 'bg-[#CB3CFF] text-[#FFFFFF]' : 'bg-[#0A1330] text-[#AEB9E1]'} `}
                                    onClick={() => handleBillingCycleChange(value.id, 'devicePhone')}
                                >
                                    <IconDevicePhone fill='none' className={`${billingCycle[value.id] === 'devicePhone' ? 'text-[#FFFFFF]' : 'text-[#AEB9E1]'}`}/>
                                    <span className='font-medium text-[12px]'>In-app</span>
                                </button>
                                <button
                                    className={`flex justify-center w-[69px] h-[30px] items-center gap-1  rounded-[4px] cursor-pointer transition ${billingCycle[value.id] === 'mail' ? 'bg-[#CB3CFF] text-[#FFFFFF]' : 'bg-[#0A1330] text-[#AEB9E1]'} `}
                                    onClick={() => handleBillingCycleChange(value.id, 'mail')}
                                >
                                    <IconMail fill='none' className={`${billingCycle[value.id] === 'mail' ? 'text-[#FFFFFF]' : 'text-[#AEB9E1]'}`}/>
                                    <span className='font-medium text-[12px]'>Email</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <button className='cursor-pointer bg-[#CB3CFF] flex items-center justify-center px-[61px] py-[14px] ml-auto font-medium text-[16px] text-[#FFFFFF] rounded'>
                Add User
            </button>
        </div>

    );
};
