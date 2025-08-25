import IconUsers from '../../assets/images/icons/users.svg?react';
import IconLess from '../../assets/images/icons/less.svg?react';
import IconCheckBox from '../../assets/images/icons/check.svg?react';
import IconCheck from '../../assets/images/icons/checkBox.svg?react';
import IconPencil from '../../assets/images/icons/pencil.svg?react';
import IconBin from '../../assets/images/icons/bin.svg?react';
import IconBag from '../../assets/images/icons/bag.svg?react';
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
import IconBagProducts from '../../assets/images/icons/bagProducts.svg?react';
import IconPrice from '../../assets/images/icons/pricing.svg?react';
import { useState, type SVGProps } from "react";

type ProductProps = {
    name: string;
    img: string;
}

type CompanyProps = {
    label: string;
    icon: React.FC<SVGProps<SVGSVGElement>>;
}

type ArrayData = {
    id: string;
    infoProduct: ProductProps;
    category: string;
    price: string;
    company: CompanyProps
    status: string;
}

const imagesProducts = import.meta.glob('../../assets/images/tableProducts/*.png', { eager: true }) as Record<string, { default: string }>;

const imageArrayProducts = Object.entries(imagesProducts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, value]) => value.default);

const data: ArrayData[] = [
    { id: "#1532", infoProduct: { name: 'Watch', img: imageArrayProducts[0] }, category: "Accessories", price: '$ 20', company: { label: 'Google', icon: IconGoogle }, status: 'In Stock' },
    { id: "#1531", infoProduct: { name: 'Mobile', img: imageArrayProducts[1] }, category: "Telecommunication", price: '$ 500', company: { label: 'Webflow', icon: IconWebFlow }, status: 'Out of stock' },
    { id: "#1530", infoProduct: { name: 'Laptop', img: imageArrayProducts[2] }, category: "NoteBook", price: '$ 800', company: { label: 'Facebook', icon: IconFacebook }, status: 'Out of stock' },
    { id: "#1529", infoProduct: { name: 'TV', img: imageArrayProducts[3] }, category: "Digital", price: '$ 250', company: { label: 'Twitter', icon: IconTwitter }, status: 'In Stock' },
    { id: "#1528", infoProduct: { name: 'Camera', img: imageArrayProducts[4] }, category: "Digital", price: '$ 100', company: { label: 'Youtube', icon: IconYoutube }, status: 'Out of stock' },
    { id: "#1534", infoProduct: { name: 'Perfume', img: imageArrayProducts[5] }, category: "Cosmetics", price: '$ 25', company: { label: 'Reddit', icon: IconReddit }, status: 'In Stock' },
    { id: "#1533", infoProduct: { name: 'Ear Pods', img: imageArrayProducts[6] }, category: "Digital", price: '$ 45', company: { label: 'Spotify', icon: IconSpotify }, status: 'Out of stock' },
    { id: "#1526", infoProduct: { name: 'Wireless Charger', img: imageArrayProducts[7] }, category: "Digital", price: '$ 10', company: { label: 'Pinterest', icon: IconPinterest }, status: 'In Stock' },
    { id: "#1537", infoProduct: { name: 'Torch', img: imageArrayProducts[8] }, category: "Light", price: '$ 20', company: { label: 'Twitch', icon: IconTwitch }, status: 'Out of stock' },
    { id: "#1535", infoProduct: { name: 'Access Point', img: imageArrayProducts[9] }, category: "Network", price: '$ 15', company: { label: 'Linkedin', icon: IconLinkedin }, status: 'Out of stock' },
    { id: "#1533", infoProduct: { name: 'Ear Pods', img: imageArrayProducts[6] }, category: "Digital", price: '$ 45', company: { label: 'Spotify', icon: IconSpotify }, status: 'Out of stock' },
    { id: "#1529", infoProduct: { name: 'TV', img: imageArrayProducts[3] }, category: "Digital", price: '$ 250', company: { label: 'Twitter', icon: IconTwitter }, status: 'In Stock' },
    { id: "#1537", infoProduct: { name: 'Torch', img: imageArrayProducts[8] }, category: "Light", price: '$ 20', company: { label: 'Twitch', icon: IconTwitch }, status: 'Out of stock' },
    { id: "#1530", infoProduct: { name: 'Laptop', img: imageArrayProducts[2] }, category: "NoteBook", price: '$ 800', company: { label: 'Facebook', icon: IconFacebook }, status: 'Out of stock' },

];

export const AllProductsListTable = () => {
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
        <div className='flex flex-col gap-5' style={{ fontFamily: 'Work Sans, sans-serif' }}>
            <div className="bg-[#0B1739] rounded-[12px] w-full border-[0.6px] border-[#0B1739] pt-[18px] flex flex-col gap-3">
                <div className="flex items-center justify-between w-full gap-5 px-8">
                    <p className="font-medium text-[16px] text-[#FFFFFF]">All Products</p>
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
                                <th className="py-[14px] pl-3 pr-8 xl:pr-0 sm:pl-8">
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

                                <th className="py-[14px] pr-12 sm:pr-8 whitespace-nowrap">
                                    <div className="flex items-center gap-[3px]">
                                        <IconUsers className="w-[10px] h-[10px]" />
                                        <span className="font-medium text-[10px] text-[#FFFFFF]">Product Name</span>
                                        <div className='flex flex-col h-full'>
                                            <IconArrowTop fill='none' className='w-[8px] h-[8px] mt-[2px]' />
                                            <IconArrowDown fill='none' className='w-[8px] h-[8px] mt-[-2px]' />
                                        </div>
                                    </div>

                                </th>

                                <th className="py-[14px] px-8 sm:px-8">
                                    <div className="flex items-center gap-[3px]">
                                        <IconBagProducts className="w-[10px] h-[10px]" />
                                        <span className="font-medium text-[10px] text-[#FFFFFF]">Category</span>
                                        <div className='flex flex-col h-full'>
                                            <IconArrowTop fill='none' className='w-[8px] h-[8px] mt-[2px]' />
                                            <IconArrowDown fill='none' className='w-[8px] h-[8px] mt-[-2px]' />
                                        </div>
                                    </div>

                                </th>
                                <th className="py-[14px] px-8 sm:px-8">
                                    <div className="flex items-center gap-[3px]">
                                        <IconPrice className="w-[10px] h-[10px]" />
                                        <span className="font-semibold text-[10px] text-[#FFFFFF]">Price</span>
                                        <div className='flex flex-col h-full'>
                                            <IconArrowTop fill='none' className='w-[8px] h-[8px] mt-[2px]' />
                                            <IconArrowDown fill='none' className='w-[8px] h-[8px] mt-[-2px]' />
                                        </div>
                                    </div>
                                </th>

                                <th className="py-[14px] px-8 sm:px-6">
                                    <div className="flex items-center gap-[3px]">
                                        <IconBag className="w-[10px] h-[10px]" />
                                        <span className="font-semibold text-[10px] text-[#FFFFFF]">Company</span>
                                        <div className='flex flex-col h-full'>
                                            <IconArrowTop fill='none' className='w-[8px] h-[8px] mt-[2px]' />
                                            <IconArrowDown fill='none' className='w-[8px] h-[8px] mt-[-2px]' />
                                        </div>
                                    </div>

                                </th>

                                <th className="py-[14px] plx-4 sm:px-4">
                                    <div className="flex items-center gap-[3px]">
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
                            {paginateData().map((product, index) => {
                                const isChecked = selectedOrders.includes(product.id);
                                return (
                                    <tr key={index}
                                        className={`hover:bg-[#0A1330] cursor-pointer ${isChecked ? 'bg-[#0A1330]' : 'bg-transparent'}`}>
                                        <td className="py-[14px] pl-3 sm:pl-8">
                                            <div
                                                className="flex items-center gap-[6px] cursor-pointer"
                                                onClick={() => toggleOrderSelection(product.id)}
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
                                            <div className='flex items-center gap-[8px]'>
                                                <img src={product.infoProduct.img} alt={product.infoProduct.name} width={28} height={28} className='rounded-full'/>
                                                <span className="text-[#FFFFFF]">{product.infoProduct.name}</span>
                                            </div>
                                        </td>
                                        <td className={`py-[14px] px-8 sm:px-8 whitespace-nowrap text-[10px] font-medium ${isChecked ? 'text-[#FFFFFF]' : ''}`}>{product.category}</td>

                                        <td className={`py-[14px] px-8 sm:pl-8 whitespace-nowrap text-[10px] font-medium ${isChecked ? 'text-[#FFFFFF]' : ''}`}>
                                            {product.price}
                                        </td>
                                        <td className={`py-[14px] px-6 sm:px-4 whitespace-nowrap text-[10px] font-medium ${isChecked ? 'text-[#FFFFFF]' : ''}`}>
                                            <div className='flex items-center gap-[2px]'>
                                                <div>
                                                    <product.company.icon />
                                                </div>
                                                <span className='font-medium text-[10px] mt-[-3px]'>{product.company.label}</span>
                                            </div>
                                        </td>

                                        <td
                                            className={`text-[10px] font-medium px-1 sm:pl-4 py-[14px] whitespace-nowrap ${isChecked ? 'text-[#FFFFFF]' : ''}`}>
                                            {product.status === 'In Stock' ? (
                                                <div className="bg-[#05C168]/20 rounded-[2px] gap-[4px] flex items-center h-[18px] w-[65px] px-[6px] border-[0.6px] border-[#14CA74]">
                                                    <div className="bg-[#14CA74] w-[3px] h-[3px] rounded-full"></div>
                                                    <span className='text-[10px] font-medium text-[#14CA74]'>{product.status}</span>
                                                </div>
                                            ) : (
                                                <div className="bg-[#F1F1F3]/20 rounded-[2px] gap-[4px] flex items-center h-[18px] w-[85px] px-[6px] border-[0.6px] border-[#AEB9E1]/20">
                                                    <div className="bg-[#AEB9E1] w-[3px] h-[3px] rounded-full"></div>
                                                    <span className='text-[10px] font-medium text-[#AEB9E1]'>{product.status}</span>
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