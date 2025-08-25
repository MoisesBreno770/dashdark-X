import IconUsers from '../../assets/images/icons/users.svg?react';
import IconHome from '../../assets/images/icons/home.svg?react';
import IconMapUsers from '../../assets/images/icons/mapUsers.svg?react';
import IconMail from '../../assets/images/icons/mail.svg?react';
import { PaymentMethods } from './PaymentMethods';

export const Billing = () => {
    return (
        <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
                <p className="text-[16px] font-medium text-[#FFFFFF]">Payment methods</p>
                <p className="text-[14px] font-medium">
                    Lorem ipsum dolor sit amet consectetur adipiscing.
                </p>
            </div>

            <div className="bg-[#0B1739] flex flex-col gap-10 pt-6 pb-[40px] px-8 border-[0.6px] rounded-sm border-[#343B4F]">
                <div className='flex flex-col gap-5'>
                    <PaymentMethods />
                </div>
                
                <div className='flex flex-col gap-5'>
                    <div className="flex flex-col gap-1">
                        <p className="text-[16px] font-medium text-[#FFFFFF]">Billing</p>
                        <p className="text-[14px] font-medium">
                            Lorem ipsum dolor sit amet consectetur adipiscing.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconUsers fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Full name</span>
                        </label>
                        <input
                            className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                            placeholder="John Carter"
                            type="text"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconHome fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Address</span>
                        </label>
                        <input
                            className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                            placeholder="601 4th St #103"
                            type="text"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconMapUsers fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">State</span>
                        </label>
                        <input
                            className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                            placeholder="Los Angeles"
                            type="text"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconMail fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Zip code</span>
                        </label>
                        <input
                            className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                            placeholder="90001"
                            type="text"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}