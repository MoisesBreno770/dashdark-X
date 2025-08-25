import IconPhone from '../../assets/images/icons/phoneUsers.svg?react';
import IconBagUsers from '../../assets/images/icons/bagUsers.svg?react';
import IconMapUsers from '../../assets/images/icons/mapUsers.svg?react';
import IconWebsite from '../../assets/images/icons/website.svg?react';

export const Team = () => {
    return (
        <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
                <p className="text-[16px] font-medium text-[#FFFFFF]">Team</p>
                <p className="text-[14px] font-medium">
                    Lorem ipsum dolor sit amet consectetur adipiscing.
                </p>
            </div>

            <div className="bg-[#0B1739] flex flex-col gap-5 py-6 px-8 border-[0.6px] rounded-sm border-[#343B4F]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                    <label className="flex self-start items-center gap-[6px] basis-[52%]">
                        <IconPhone fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                        <span className="font-medium text-[12px] text-[#FFFFFF]">Team name</span>
                    </label>
                    <input
                        className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                        placeholder="(123) 456 - 7890"
                        type="text"
                    />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                    <label className="flex self-start items-center gap-[6px] basis-[52%]">
                        <IconBagUsers fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                        <span className="font-medium text-[12px] text-[#FFFFFF]">Rank</span>
                    </label>
                    <select className="w-full opacity-55 cursor-pointer font-medium text-[12px] py-[11px] px-3 rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none">
                        <option value="ceo" className='bg-[#081028] font-medium text-[#AEB9E1]'>CEO & Founder</option>
                        <option value="cto" className='bg-[#081028] font-medium text-[#AEB9E1]'>CTO</option>
                        <option value="lead" className='bg-[#081028] font-medium text-[#AEB9E1]'>Team Lead</option>
                    </select>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                    <label className="flex self-start items-center gap-[6px] basis-[52%]">
                        <IconMapUsers fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                        <span className="font-medium text-[12px] text-[#FFFFFF]">Office</span>
                    </label>
                    <input
                        className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                        placeholder="New York, NY"
                        type="text"
                    />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                    <label className="flex self-start items-center gap-[6px] basis-[52%]">
                        <IconWebsite fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                        <span className="font-medium text-[12px] text-[#FFFFFF]">mail</span>
                    </label>
                    <input
                        className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                        placeholder="dashdark.com"
                        type="text"
                    />
                </div>
            </div>
        </div>
    )
}