import { GetTemplateButton } from "./Button/GetTemplateButton"
import { Logo } from "./Logo/Logo"
import IconArrowRight from '../assets/images/icons/arrowRight.svg?react';
import IconArrowLeft from '../assets/images/icons/arrowLeft.svg?react';
import { NavBar } from "./NavBar/NavBar"
import { NavBarAfterLine } from "./NavBar/NavBarAfterLine"
import { SearchBar } from "./SearchBar/SearchBar"
import { UserControls } from "./UserProfileSidebar/UserControls"

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
    return (
        <aside className={`${isOpen ? 'w-[300px] py-[2rem]' : 'w-0 p-0'}
        bg-[#081028] h-screen  shadow-[4px_0_8px_rgba(0,0,0,0.1)] fixed top-0 left-0 z-40 overflow-y-auto overflow-x-hidden flex flex-col gap-5 transition-all duration-300 ease-in-out`}>
            <div className="flex items-center justify-between px-[1.72rem]">
                <Logo />
                <div onClick={onClose} className="flex xl:hidden items-center">
                    <IconArrowLeft fill="none" className="cursor-pointer" />
                    <IconArrowRight fill="none" className="cursor-pointer" />
                </div>
            </div>
            <div className="w-full px-[1.72rem] py-[15px]">
                <SearchBar />

            </div>
            <NavBar />
            <div className="w-full bg-[#FFFFFF] opacity-50 h-[0.1px]"></div>
            <NavBarAfterLine />
            <UserControls />
            <GetTemplateButton />
        </aside>
    )
}