import { useEffect, useState, type ReactNode } from "react";
import { Sidebar } from "./components/Sidebar";

interface LayoutProps {
    children?: (props: { openSidebar: () => void }) => ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1280) {
                setIsSidebarOpen(false);
            } else {
                setIsSidebarOpen(true);
            }
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);
    return (
        <>
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(prop => !prop)} />
            <main className={`${isSidebarOpen ? 'xl:ml-[300px] ml-0': 'ml-0'} flex flex-col gap-6 ml-0 p-[2rem] overflow-x-hidden`}>
                {children?.({ openSidebar: () => setIsSidebarOpen(prop => !prop) })}
            </main>
        </>
    );
};