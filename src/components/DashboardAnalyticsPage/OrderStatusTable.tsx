import { DateRangePickerAnalytics } from "./DateRangePickerAnalytics";
import IconCalendar from '../../assets/images/icons/calendar.svg?react';
import IconUsers from '../../assets/images/icons/users.svg?react';
import IconLess from '../../assets/images/icons/less.svg?react';
import IconCheckBox from '../../assets/images/icons/check.svg?react';
import IconMap from '../../assets/images/icons/map.svg?react';
import IconCheck from '../../assets/images/icons/checkBox.svg?react';
import IconPencil from '../../assets/images/icons/pencil.svg?react';
import IconBin from '../../assets/images/icons/bin.svg?react';
import { useState } from "react";

type ClientProps = {
    name: string;
    email: string;
}

type ArrayData = {
    order: string;
    client: ClientProps;
    date: string;
    status: string;
    country: string;
    total: string;
}

const data: ArrayData[] = [
    { order: "#1532", client: { name: 'John Carter', email: 'hello@johncarter.com' }, date: "Jan 30, 2024", status: 'Paid', country: 'United States', total: "1,099.24", },
    { order: "#1531", client: { name: 'Sophie Moore', email: 'contact@sophiemoore.com' }, date: "Jan 27, 2024", status: 'Pending', country: 'United Kingdom', total: "5,870.32", },
    { order: "#1530", client: { name: 'Matt Cannon', email: 'info@mattcannon.com' }, date: "Jan 24, 2024", status: 'Failed', country: 'Australia', total: "13,899.48", },
    { order: "#1529", client: { name: 'Graham Hills', email: 'hi@grahamhills.com' }, date: "Jan 21, 2024", status: 'Paid', country: 'India', total: "1,569.12", },
    { order: "#1528", client: { name: 'Sandy Houston', email: 'contact@sandyhouston.com' }, date: "Jan 18, 2024", status: 'Pending', country: 'Canada', total: "899.16", },
    { order: "#1527", client: { name: 'Andy Smith', email: 'hello@andysmith.com' }, date: "Jan 15, 2024", status: 'Paid', country: 'United States', total: "2,449.64", },
];

export const OrderStatusTable = () => {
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
            setSelectedOrders(data.map((d) => d.order));
        }
        setAllSelected(!allSelected);
    };

    return (
        <div className="bg-[#0B1739] w-full border-[0.6px] border-[#0B1739] pt-[18px] rounded-xl flex flex-col gap-3">
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between w-full gap-5 px-8">
                <p className="font-medium text-[18px] text-[#FFFFFF]">Order Status</p>
                <div className="flex">
                    <DateRangePickerAnalytics />
                </div>
            </div>
            <div className="overflow-x-auto max-w-full">
                <table className="min-w-full border-collapse text-left">
                    <thead>
                        <tr>
                            <th className="py-[14px] pl-3 sm:pl-8">
                                <div
                                    className="flex items-center gap-[6px] cursor-pointer"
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
                                    <span className="font-semibold text-[10px] text-[#FFFFFF]">Order</span>
                                </div>
                            </th>
                            <th className="py-[14px] pl-3 sm:pl-8">
                                <div className="flex items-center gap-[2px]">
                                    <IconUsers className="w-[10px] h-[10px]" />
                                    <span className="font-semibold text-[10px] text-[#FFFFFF]">Client</span>
                                </div>

                            </th>

                            <th className="py-[14px] pl-3 sm:pl-8">
                                <div className="flex items-center gap-[2px]">
                                    <IconCalendar />
                                    <span className="font-semibold text-[10px] text-[#FFFFFF]">Date</span>
                                </div>

                            </th>
                            <th className="py-[14px] pl-3 sm:pl-8">
                                <div className="flex items-center gap-[2px]">
                                    <IconCheckBox />
                                    <span className="font-semibold text-[10px] text-[#FFFFFF]">Status</span>
                                </div>

                            </th>

                            <th className="py-[14px] pl-3 sm:pl-8">
                                <div className="flex items-center gap-[2px]">
                                    <IconMap />
                                    <span className="font-semibold text-[10px] text-[#FFFFFF]">Country</span>
                                </div>

                            </th>

                            <th className="py-[14px] pl-3 sm:pl-8">
                                <span className="font-semibold text-[10px] text-[#FFFFFF]">Total</span>
                            </th>

                            <th className="py-[14px] pl-3 sm:pl-8">
                                <span className="font-semibold text-[10px] text-[#FFFFFF]"></span>
                            </th>

                        </tr>
                    </thead>
                    <tbody>
                        {data.map((recent, index) => {
                            const isChecked = selectedOrders.includes(recent.order);
                            return (
                                <tr key={index}
                                    className={`hover:bg-[#0A1330] cursor-pointer ${isChecked ? 'bg-[#0A1330]' : 'bg-transparent'}`}>
                                    <td className="py-[14px] pl-3 sm:pl-8">
                                        <div
                                            className="flex items-center gap-[6px] cursor-pointer"
                                            onClick={() => toggleOrderSelection(recent.order)}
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
                                    <td className={`py-[16px] pl-3 sm:pl-8 whitespace-nowrap text-[10px] font-medium `}>
                                        <div className="flex flex-col">
                                            <span className="text-[#FFFFFF]">{recent.client.name}</span>
                                            <span>{recent.client.email}</span>
                                        </div>
                                    </td>
                                    <td className={`py-[14px] pl-3 sm:pl-8 whitespace-nowrap text-[10px] font-medium ${isChecked ? 'text-[#FFFFFF]' : ''}`}>{recent.date}</td>

                                    <td className="py-[14px] pl-3 sm:pl-8" >
                                        {recent.status === 'Paid' ? (
                                            <div className="bg-[#05C168]/20 rounded-[2px] gap-[4px] flex items-center h-[18px] w-[54px] px-[6px] border-[0.6px] border-[#14CA74]">
                                                <div className="bg-[#14CA74] w-[3px] h-[3px] rounded-full"></div>
                                            </div>
                                        ) : recent.status === 'Pending' ? (
                                            <div className="bg-[#FFB016]/20 rounded-[2px] gap-[4px] flex items-center h-[18px] w-[54px] px-[6px] border-[0.6px] border-[#FDB52A]">
                                                <div className="bg-[#FDB52A] w-[3px] h-[3px] rounded-full"></div>

                                            </div>
                                        ) : (
                                            <div className="bg-[#FF5A65]/20 rounded-[2px] gap-[4px] flex items-center h-[18px] w-[54px] px-[6px] border-[0.6px] border-[#FF5A65]">
                                                <div className="bg-[#FF5A65] w-[3px] h-[3px] rounded-full"></div>
                                            </div>
                                        )}
                                    </td>
                                    <td className={`py-[14px] pl-3 sm:pl-8 whitespace-nowrap text-[10px] font-medium ${isChecked ? 'text-[#FFFFFF]' : ''}`}>{recent.country}</td>

                                    <td
                                        className={`text-[10px] font-medium pl-3 sm:pl-8 py-[14px] whitespace-nowrap ${isChecked ? 'text-[#FFFFFF]' : ''}`}>$ {recent.total}</td>
                                    <td
                                        className={`text-[10px] font-medium pl-3 sm:pl-8 py-[14px] whitespace-nowrap ${isChecked ? 'text-[#FFFFFF]' : ''}`}>
                                        <div className="flex items-center gap-1">
                                            <IconPencil className="cursor-pointer"/>
                                            <IconBin className="cursor-pointer"/>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}