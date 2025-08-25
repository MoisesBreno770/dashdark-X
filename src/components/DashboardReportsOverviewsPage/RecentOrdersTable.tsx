import { DateRangePicker } from "./DateRangePicker";
import IconCalendar from '../../assets/images/icons/calendar.svg?react';
import IconLess from '../../assets/images/icons/less.svg?react';
import IconCheckBox from '../../assets/images/icons/check.svg?react';
import IconCheck from '../../assets/images/icons/checkBox.svg?react';
import { useState } from "react";

type ArrayData = {
    order: string;
    date: string;
    status: string;
    total: string;
}

const data: ArrayData[] = [
    { order: "#1532", date: "Dec 30, 10:06 AM", status: 'Paid', total: "329.40", },
    { order: "#1531", date: "Dec 29, 2:59 AM", status: 'Pending', total: "117.24", },
    { order: "#1530", date: "Dec 29, 12:54 AM", status: 'Pending', total: "52.16", },
    { order: "#1529", date: "Dec 29, 12:54 AM", status: 'Paid', total: "350.52", },
    { order: "#1528", date: "Dec 27, 2:20 PM", status: 'Pending', total: "246.78", },
    { order: "#1527", date: "Dec 26, 9:48 AM", status: 'Paid', total: "64.00", },
];

export const RecentOrdersTable = () => {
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
                <p className="font-medium text-[18px] text-[#FFFFFF]">Recent Orders</p>
                <div className="flex">
                    <DateRangePicker />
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
                                <span className="font-semibold text-[10px] text-[#FFFFFF]">Total</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((recent, index) => {
                            const isChecked = selectedOrders.includes(recent.order);
                            return (
                                <tr key={index} 
                                className={`hover:bg-[#0A1330] cursor-pointer ${isChecked ? 'bg-[#0A1330]': 'bg-transparent'}`}>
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
                                                {recent.order}
                                            </span>
                                        </div>
                                    </td>
                                    <td className={`py-[14px] pl-3 sm:pl-8 whitespace-nowrap text-[10px] font-medium ${isChecked ? 'text-[#FFFFFF]' : ''}`}>{recent.date}</td>
                                    <td className="py-[14px] pl-3 sm:pl-8" >
                                        {recent.status === 'Paid' ? (
                                            <div className="bg-[#05C168]/20 rounded-[2px] gap-[4px] flex items-center h-[18px] px-[6px] w-fit border-[0.6px] border-[#14CA74]">
                                                <div className="bg-[#14CA74] w-[3px] h-[3px] rounded-full"></div>
                                                <p className="font-medium text-[10px] text-[#14CA74]">{recent.status}</p>
                                            </div>
                                        ) : (
                                            <div className="bg-[#FFB016]/20 rounded-[2px] gap-[4px] flex items-center h-[18px] px-[6px] w-fit border-[0.6px] border-[#FDB52A]">
                                                <div className="bg-[#FDB52A] w-[3px] h-[3px] rounded-full"></div>
                                                <p className="font-medium text-[10px] text-[#FDB52A]">{recent.status}</p>
                                            </div>
                                        )}
                                    </td>
                                    <td 
                                    className={`text-[10px] font-medium pl-3 sm:pl-8 py-[14px] whitespace-nowrap ${isChecked ? 'text-[#FFFFFF]' : ''}`}>$ {recent.total}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}