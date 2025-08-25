import IconUsers from '../../assets/images/icons/users.svg?react';
import IconLess from '../../assets/images/icons/less.svg?react';
import IconCheckBox from '../../assets/images/icons/check.svg?react';
import IconMap from '../../assets/images/icons/map.svg?react';
import IconCheck from '../../assets/images/icons/checkBox.svg?react';
import IconPencil from '../../assets/images/icons/pencil.svg?react';
import IconBin from '../../assets/images/icons/bin.svg?react';
import IconBag from '../../assets/images/icons/bag.svg?react';
import IconPhone from '../../assets/images/icons/phone.svg?react';
import IconArrowTop from '../../assets/images/icons/arrowTop.svg?react';
import IconArrowDown from '../../assets/images/icons/arrowDown.svg?react';
import IconGoogle from '../../assets/images/icons/google.svg?react';
import IconWebFlow from '../../assets/images/icons/webflow.svg?react';
import IconFacebook from '../../assets/images/icons/facebook.svg?react';
import IconTwitter from '../../assets/images/icons/twitter.svg?react';
import IconYoutube from '../../assets/images/icons/youtube.svg?react';
import IconReddit from '../../assets/images/icons/reddit.svg?react';
import IconSpotify from '../../assets/images/icons/spotify.svg?react';
import IconPinterest from '../../assets/images/icons/pinterest.svg?react';
import IconTwitch from '../../assets/images/icons/twitch.svg?react';
import IconLinkedin from '../../assets/images/icons/twitch.svg?react';
import IconArrowLeftLarge from '../../assets/images/icons/arrowLeftLarge.svg?react';
import IconArrowRightLarge from '../../assets/images/icons/arrowRightLarge.svg?react';
import { useState, type SVGProps } from "react";

type UserProps = {
    name: string;
    img: string;
    email: string;
}

type CompanyProps = {
    label: string;
    icon: React.FC<SVGProps<SVGSVGElement>>;
}

type ArrayData = {
    id: string;
    infoClient: UserProps;
    phone: string;
    location: string;
    company: CompanyProps
    status: string;
}

const imagesUsers = import.meta.glob('../../assets/images/tableUsers/*.png', { eager: true }) as Record<string, { default: string }>;

const imageArrayUsers = Object.entries(imagesUsers)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, value]) => value.default);

const data: ArrayData[] = [
    { id: "#1532", infoClient: { name: 'John Carter', email: 'john@google.com', img: imageArrayUsers[0] }, phone: "(414) 907 - 1274", location: 'United States', company: { label: 'Google', icon: IconGoogle }, status: 'Online' },
    { id: "#1531", infoClient: { name: 'Sophie Moore', email: 'sophie@webflow.com', img: imageArrayUsers[1] }, phone: "(240) 480 - 4277", location: 'United Kingdom', company: { label: 'Webflow', icon: IconWebFlow }, status: 'Offline' },
    { id: "#1530", infoClient: { name: 'Matt Cannon', email: 'matt@facebook.com', img: imageArrayUsers[2] }, phone: "(318) 698 - 9889", location: 'Australia', company: { label: 'Facebook', icon: IconFacebook }, status: 'Offline' },
    { id: "#1529", infoClient: { name: 'Graham Hills', email: 'graham@twitter.com', img: imageArrayUsers[3] }, phone: "(540) 627 - 3890", location: 'India', company: { label: 'Twitter', icon: IconTwitter }, status: 'Online' },
    { id: "#1528", infoClient: { name: 'Sandy Houston', email: 'sandy@youtube.com', img: imageArrayUsers[4] }, phone: "(440) 410 - 3848", location: 'Canada', company: { label: 'Youtube', icon: IconYoutube }, status: 'Offline' },
    { id: "#1534", infoClient: { name: 'Andy Smith', email: 'andy@reddit.com', img: imageArrayUsers[5] }, phone: "(504) 458 - 3268", location: 'United States', company: { label: 'Reddit', icon: IconReddit }, status: 'Online' },
    { id: "#1533", infoClient: { name: 'Lilly Woods', email: 'lilly@spotify.com', img: imageArrayUsers[6] }, phone: "(361) 692 - 1819", location: 'Australia', company: { label: 'Spotify', icon: IconSpotify }, status: 'Offline' },
    { id: "#1526", infoClient: { name: 'Patrick Meyer', email: 'patrick@pinterest.com', img: imageArrayUsers[7] }, phone: "(760) 582 - 5670", location: 'United Kingdom', company: { label: 'Pinterest', icon: IconPinterest }, status: 'Online' },
    { id: "#1537", infoClient: { name: 'Frances Willen', email: 'frances@twitch.com', img: imageArrayUsers[8] }, phone: "(216) 496 - 5864", location: 'Canada', company: { label: 'Twitch', icon: IconTwitch }, status: 'Offline' },
    { id: "#1535", infoClient: { name: 'Ernest Houston', email: 'ernest@linkedin.com', img: imageArrayUsers[9] }, phone: "(704) 339 - 8813", location: 'India', company: { label: 'Linkedin', icon: IconLinkedin }, status: 'Offline' },
    { id: "#1533", infoClient: { name: 'Lilly Woods', email: 'lilly@spotify.com', img: imageArrayUsers[6] }, phone: "(361) 692 - 1819", location: 'Australia', company: { label: 'Spotify', icon: IconSpotify }, status: 'Offline' },
    { id: "#1526", infoClient: { name: 'Patrick Meyer', email: 'patrick@pinterest.com', img: imageArrayUsers[7] }, phone: "(760) 582 - 5670", location: 'United Kingdom', company: { label: 'Pinterest', icon: IconPinterest }, status: 'Online' },
    { id: "#1537", infoClient: { name: 'Frances Willen', email: 'frances@twitch.com', img: imageArrayUsers[8] }, phone: "(216) 496 - 5864", location: 'Canada', company: { label: 'Twitch', icon: IconTwitch }, status: 'Offline' },
    { id: "#1535", infoClient: { name: 'Ernest Houston', email: 'ernest@linkedin.com', img: imageArrayUsers[9] }, phone: "(704) 339 - 8813", location: 'India', company: { label: 'Linkedin', icon: IconLinkedin }, status: 'Offline' },
    { id: "#1533", infoClient: { name: 'Lilly Woods', email: 'lilly@spotify.com', img: imageArrayUsers[6] }, phone: "(361) 692 - 1819", location: 'Australia', company: { label: 'Spotify', icon: IconSpotify }, status: 'Offline' },
    { id: "#1526", infoClient: { name: 'Patrick Meyer', email: 'patrick@pinterest.com', img: imageArrayUsers[7] }, phone: "(760) 582 - 5670", location: 'United Kingdom', company: { label: 'Pinterest', icon: IconPinterest }, status: 'Online' },
    { id: "#1537", infoClient: { name: 'Frances Willen', email: 'frances@twitch.com', img: imageArrayUsers[8] }, phone: "(216) 496 - 5864", location: 'Canada', company: { label: 'Twitch', icon: IconTwitch }, status: 'Offline' },
    { id: "#1535", infoClient: { name: 'Ernest Houston', email: 'ernest@linkedin.com', img: imageArrayUsers[9] }, phone: "(704) 339 - 8813", location: 'India', company: { label: 'Linkedin', icon: IconLinkedin }, status: 'Offline' },
];

export const AllUsersDXTable = () => {
    const [selectedOrders, setSelectedOrders] = useState<string[]>([]);

    const toggleOrderSelection = (orderId: string) => {
        setSelectedOrders(prev =>
            prev.includes(orderId)
                ? prev.filter(id => id !== orderId)
                : [...prev, orderId]
        );
    };

    const [allSelected, setAllSelected] = useState(false);

    const toggleSelectAll = () => {
        if (allSelected) {
            setSelectedOrders([]);
        } else {
            setSelectedOrders(data.map((d) => d.id));
        }
        setAllSelected(!allSelected);
    };

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    const paginateData = () => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return data.slice(startIndex, endIndex);
    };

    const totalItems = data.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
    };

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className='flex flex-col gap-5'>
            <div className="bg-[#0B1739] rounded-[12px] w-full border-[0.6px] border-[#0B1739] pt-[18px] flex flex-col gap-3">
                <div className="flex items-center justify-between w-full gap-5 px-8">
                    <p style={{ fontFamily: 'Work Sans, sans-serif' }} className="font-medium text-[16px] text-[#FFFFFF]">All Users</p>
                    <div>
                        <p className="font-medium text-[14px]">
                            <span className='text-[#CB3CFF]'>{startItem} - {endItem}</span> <span className='text-[#AEB9E1]'>of {totalItems}</span>
                        </p>
                    </div>

                </div>
                <div className="overflow-x-auto max-w-full pr-2">
                    <table className="min-w-full border-collapse text-left border-t-[0.6px] border-[#343B4F]">
                        <thead>
                            <tr>
                                <th className="py-[14px] pl-3 sm:pl-8">
                                    <div
                                        className="flex items-center gap-[5px] cursor-pointer"
                                        onClick={toggleSelectAll}
                                    >
                                        <div
                                            className={`w-3 h-3 rounded-[2px] flex items-center justify-center transition-colors duration-150 ${allSelected
                                                ? 'bg-[#CB3CFF] border-[0.4px] border-[#CB3CFF]'
                                                : 'bg-transparent border-[0.4px] border-[#7E89AC]'
                                                }`}
                                        >
                                            {allSelected && <IconLess className="w-[6px] h-[6px]" />}
                                        </div>

                                    </div>
                                </th>
                                <th className="py-[14px] pr-8 sm:pr-8">
                                    <div className="flex items-center gap-[5px]">
                                        <IconUsers className="w-[10px] h-[10px]" />
                                        <span className="font-semibold text-[10px] text-[#FFFFFF]">Name</span>
                                        <div className='flex flex-col h-full'>
                                            <IconArrowTop fill='none' className='w-[8px] h-[8px] mt-[2px]' />
                                            <IconArrowDown fill='none' className='w-[8px] h-[8px] mt-[-2px]' />
                                        </div>
                                    </div>

                                </th>

                                <th className="py-[14px] px-8 sm:px-8">
                                    <div className="flex items-center gap-[5px]">
                                        <IconPhone className="w-[10px] h-[10px]" />
                                        <span className="font-semibold text-[10px] text-[#FFFFFF]">Phone</span>
                                        <div className='flex flex-col h-full'>
                                            <IconArrowTop fill='none' className='w-[8px] h-[8px] mt-[2px]' />
                                            <IconArrowDown fill='none' className='w-[8px] h-[8px] mt-[-2px]' />
                                        </div>
                                    </div>

                                </th>
                                <th className="py-[14px] px-8 sm:px-8">
                                    <div className="flex items-center gap-[5px]">
                                        <IconMap className="w-[10px] h-[10px]" />
                                        <span className="font-semibold text-[10px] text-[#FFFFFF]">Location</span>
                                        <div className='flex flex-col h-full'>
                                            <IconArrowTop fill='none' className='w-[8px] h-[8px] mt-[2px]' />
                                            <IconArrowDown fill='none' className='w-[8px] h-[8px] mt-[-2px]' />
                                        </div>
                                    </div>
                                </th>

                                <th className="py-[14px] px-8 sm:px-8">
                                    <div className="flex items-center gap-[5px]">
                                        <IconBag className="w-[10px] h-[10px]" />
                                        <span className="font-semibold text-[10px] text-[#FFFFFF]">Company</span>
                                        <div className='flex flex-col h-full'>
                                            <IconArrowTop fill='none' className='w-[8px] h-[8px] mt-[2px]' />
                                            <IconArrowDown fill='none' className='w-[8px] h-[8px] mt-[-2px]' />
                                        </div>
                                    </div>

                                </th>

                                <th className="py-[14px] plx-4 sm:px-4">
                                    <div className="flex items-center gap-[5px]">
                                        <IconCheckBox />
                                        <span className="font-semibold text-[10px] text-[#FFFFFF]">Status</span>
                                        <div className='flex flex-col h-full'>
                                            <IconArrowTop fill='none' className='w-[8px] h-[8px] mt-[2px]' />
                                            <IconArrowDown fill='none' className='w-[8px] h-[8px] mt-[-2px]' />
                                        </div>
                                    </div>
                                </th>

                                <th className="py-[14px] px-8 sm:px-8">
                                    <span className="font-semibold text-[10px] text-[#FFFFFF]"></span>
                                </th>

                            </tr>
                        </thead>
                        <tbody>
                            {paginateData().map((people, index) => {
                                const isChecked = selectedOrders.includes(people.id);
                                return (
                                    <tr key={index}
                                        className={`hover:bg-[#0A1330] cursor-pointer ${isChecked ? 'bg-[#0A1330]' : 'bg-transparent'}`}>
                                        <td className="py-[14px] pl-3 sm:pl-8">
                                            <div
                                                className="flex items-center gap-[6px] cursor-pointer"
                                                onClick={() => toggleOrderSelection(people.id)}
                                            >
                                                <div
                                                    className={`w-3 h-3 rounded-[2px] flex items-center justify-center transition-colors duration-150 ${isChecked
                                                        ? 'bg-[#CB3CFF] border-[0.4px] border-[#CB3CFF]'
                                                        : 'bg-transparent border-[0.4px] border-[#7E89AC]'
                                                        }`}
                                                >
                                                    {isChecked && <IconCheck className="w-[6px] h-[6px]" />}
                                                </div>
                                                <span className="text-[10px] font-medium text-[#FFFFFF]">
                                                    {/* {recent.order} */}
                                                </span>
                                            </div>
                                        </td>
                                        <td className={`py-[16px] pr-8 sm:pr-8  text-[10px] font-medium `}>
                                            <div className='flex items-center space-x-1'>
                                                <img src={people.infoClient?.img} alt={people.infoClient.name} width={28} height={28} />
                                                <div className="flex flex-col">
                                                    <span className="text-[#FFFFFF]">{people.infoClient.name}</span>
                                                    <span>{people.infoClient.email}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className={`py-[14px] px-8 sm:px-8 whitespace-nowrap text-[10px] font-medium ${isChecked ? 'text-[#FFFFFF]' : ''}`}>{people.phone}</td>

                                        <td className={`py-[14px] px-8 sm:pl-8 whitespace-nowrap text-[10px] font-medium ${isChecked ? 'text-[#FFFFFF]' : ''}`}>
                                            {people.location}
                                        </td>
                                        <td className={`py-[14px] px-3 sm:px-8 whitespace-nowrap text-[10px] font-medium ${isChecked ? 'text-[#FFFFFF]' : ''}`}>
                                            <div className='flex items-center gap-[2px]'>
                                                <div>
                                                    <people.company.icon />
                                                </div>
                                                <span className='font-medium text-[10px] mt-[-3px]'>{people.company.label}</span>
                                            </div>
                                        </td>

                                        <td
                                            className={`text-[10px] font-medium px-4 sm:pl-4 py-[14px] whitespace-nowrap ${isChecked ? 'text-[#FFFFFF]' : ''}`}>
                                            {people.status === 'Online' ? (
                                                <div className="bg-[#05C168]/20 rounded-[2px] gap-[4px] flex items-center h-[18px] w-[54px] px-[6px] border-[0.6px] border-[#14CA74]">
                                                    <div className="bg-[#14CA74] w-[3px] h-[3px] rounded-full"></div>
                                                    <span className='text-[10px] font-medium text-[#14CA74]'>{people.status}</span>
                                                </div>
                                            ) : (
                                                <div className="bg-[#F1F1F3]/20 rounded-[2px] gap-[4px] flex items-center h-[18px] w-[54px] px-[6px] border-[0.6px] border-[#AEB9E1]/20">
                                                    <div className="bg-[#AEB9E1] w-[3px] h-[3px] rounded-full"></div>
                                                    <span className='text-[10px] font-medium text-[#AEB9E1]'>{people.status}</span>
                                                </div>
                                            )}
                                        </td>
                                        <td
                                            className={`text-[10px] font-medium px-8 sm:px-8 py-[14px] whitespace-nowrap ${isChecked ? 'text-[#FFFFFF]' : ''}`}>
                                            <div className="flex items-center gap-1">
                                                <IconPencil className="cursor-pointer" />
                                                <IconBin className="cursor-pointer" />
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>


            </div>

            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
                <p className="text-[#FFFFFF] text-[12px] font-medium">
                    {startItem} - {endItem} of {totalItems}
                </p>

                <div className='flex items-center gap-10'>
                    <div className="flex items-center gap-3">
                        <label className="text-[#FFFFFF] text-[12px]">Rows per page</label>
                        <select
                            value={itemsPerPage}
                            onChange={handleItemsPerPageChange}
                            className="bg-[#0A1330] text-[#FFFFFF] font-medium text-[10px] px-4 py-1 rounded-md outline-none cursor-pointer"
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={15}>15</option>
                            <option value={20}>20</option>
                        </select>
                    </div>

                    <div className="flex justify-center items-center gap-1">
                        <button
                            className="bg-[#0A1330] px-[6px] py-[6px] rounded-[4px] cursor-pointer"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            <IconArrowLeftLarge />

                        </button>
                        <button
                            className="bg-[#0A1330] px-[6px] py-[6px] rounded-[4px] cursor-pointer"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages || totalItems <= itemsPerPage}
                        >
                            <IconArrowRightLarge />

                        </button>
                    </div>
                </div>


            </div>
        </div>

    )
}