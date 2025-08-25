
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { FaArrowLeft } from "react-icons/fa";
import IconPhone from '@/assets/images/icons/phoneFeatures.svg?react';

interface ChatHeaderProps {
  selected: {
    name: string;
    email: string;
    avatar: string;
  };
  isMobile?: boolean;
  onBackClick?: () => void;
}

export const ChatHeader = ({ selected, isMobile = false, onBackClick }: ChatHeaderProps) => {
  return (
    <div
      className={`${
        isMobile ? "fixed w-full z-[1000]" : ""
      } flex flex-col xl:flex-row justify-between gap-5 xl:gap-0 xl:items-center border-b border-[#343B4F] py-[19px] px-[30px]`}
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <Avatar className="w-10 h-10">
            <AvatarImage src={selected.avatar} />
          </Avatar>
          <div className="absolute bottom-[2px] right-[2px] w-[6.24px] h-[6.24px] rounded-full bg-[#05C168]" />
        </div>

        <div>
          <p className="font-medium text-[16px] text-[#FFFFFF]">{selected.name}</p>
          <p className="font-medium text-[12px] text-[#AEB9E1]">{selected.email}</p>
        </div>

        {isMobile && (
          <FaArrowLeft onClick={onBackClick} className="ml-auto text-[#FFFFFF] block xl:hidden" />
        )}
      </div>

      <button className="flex items-center justify-center w-[110px] h-[30px] cursor-pointer rounded gap-1 bg-[#CB3CFF] p-[8px]">
        <IconPhone className="text-[#FFFFFF]" />
        <span className="font-medium text-[12px] text-[#FFFFFF]">
          Call {selected.name.split(" ")[0]}
        </span>
      </button>
    </div>
  );
};
