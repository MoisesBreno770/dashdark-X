import { FaBars } from "react-icons/fa";

interface SaudationDashboardProps {
    onMenuClick: () => void;
}

export const SaudationDashboard = ({ onMenuClick }: SaudationDashboardProps) => {
    return (
        <article className="flex items-center justify-between w-auto sm:w-full xl:w-[70%] gap-5">
            <div className="flex flex-col gap-1">

                <p className="text-[24px] font-semibold text-[#FFFFFF]">Welcome back, John</p>
                <p className="text-[12px]">Measure your advertising ROI and report website traffic.</p>
            </div>
            <div className="mt-0 xl:mt-[15px] self-center xl:self-center">
                <FaBars size={30} onClick={onMenuClick} className="cursor-pointer block xl:hidden"></FaBars>
            </div>
        </article>
    )
}