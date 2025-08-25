import { FaBars } from "react-icons/fa";
import { SearchBar } from "../SearchBar/SearchBar";

interface SaudationProductsListProps {
    title: string;
    onMenuClick: () => void;
    searchBarVisible: boolean;
    titlePlaceholder?: string;
}

export const SaudationProductsList = ({ title, onMenuClick, searchBarVisible }: SaudationProductsListProps) => {
    return (
        <div className="flex flex-col xl:flex-row items-start xl:items-center w-full gap-10">
            <div className="flex items-center justify-between w-full xl:w-auto">
                <p className="text-[20px] font-semibold text-[#FFFFFF]">{title}</p>
                <FaBars size={30} onClick={onMenuClick} className="cursor-pointer mt-0 xl:mt-[15px] self-center xl:self-center block xl:hidden"></FaBars>

            </div>
            {searchBarVisible ? (
                <div className="w-full xl:w-[38.4%]">
                    <SearchBar titlePlaceholder="Search for product..."/>
                </div>
            ) : null}

        </div>
    )
}