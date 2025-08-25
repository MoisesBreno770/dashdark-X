import { FaBars } from "react-icons/fa";

interface SaudationDashboardProps {
    onMenuClick: () => void;
}

export const SaudationDashboardAnalytics = ({ onMenuClick }: SaudationDashboardProps) => {
    return (
        <article className="flex items-center justify-between w-full xl:w-[70%] gap-5">
            <p className="text-[20px] font-semibold text-[#FFFFFF]">Analytics</p>
            <FaBars size={30} onClick={onMenuClick} className="cursor-pointer mt-0 xl:mt-[15px] self-center xl:self-center block xl:hidden"></FaBars>
        </article>
    )
}