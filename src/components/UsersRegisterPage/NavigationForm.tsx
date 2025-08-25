import IconPencilForm from '../../assets/images/icons/pencilForm.svg?react';
import IconUsers from '../../assets/images/icons/users.svg?react';
import IconCreditCard from '../../assets/images/icons/creditCard.svg?react';
import IconNotifications from '../../assets/images/icons/notifications.svg?react';

interface NavigationFormProps {
    tab: "personal" | "team" | "billing" | "notifications";
    setTab: React.Dispatch<React.SetStateAction<"personal" | "team" | "billing" | "notifications">>;
}

export const NavigationForm = ({ tab, setTab }: NavigationFormProps) => {
    return (
        <div className="w-68 xl:w-78 flex flex-col gap-5 border-r-[0.6px] border-[#343B4F]">
            <p className="font-medium text-[16px] text-[#FFFFFF]">Credentials</p>
            <div className="flex flex-col gap-[8px] pr-16">
                <button
                    className={`cursor-pointer w-full px-[10px] h-[42px] rounded-[8px] ${tab === "personal" ? "bg-[#0A1330]" : "hover:bg-[#0A1330]"} flex items-center gap-[6px]`}
                    onClick={() => setTab("personal")}
                >
                    <IconPencilForm fill="none" className={`w-[12px] h-[12px] ${tab === 'personal' ? 'text-[#FFFFFF]' : 'text-[#D1DBF9] hover:text-[#FFFFFF]'}`} />
                    <span className={`font-medium text-[14px] ${tab === 'personal' ? 'text-[#FFFFFF]' : 'text-[#AEB9E1] hover:text-[#FFFFFF]'}`}>Personal Information</span>
                </button>

                <button
                    className={`cursor-pointer w-full px-[10px] h-[42px] rounded-[8px] ${tab === "team" ? "bg-[#0A1330]" : "hover:bg-[#0A1330]"} flex items-center gap-[6px]`}
                    onClick={() => setTab("team")}
                >
                    <IconUsers fill="none" className={`w-[12px] h-[12px] ${tab === 'team' ? 'text-[#FFFFFF]' : 'text-[#D1DBF9] hover:text-[#FFFFFF]'}`} />
                    <span className={`font-medium text-[14px] ${tab === 'team' ? 'text-[#FFFFFF]' : 'text-[#AEB9E1] hover:text-[#FFFFFF]'}`}>Team</span>
                </button>

                <button
                    className={`cursor-pointer w-full px-[10px] h-[42px] rounded-[8px] ${tab === "billing" ? "bg-[#0A1330]" : "hover:bg-[#0A1330]"} flex items-center gap-[6px]`}
                    onClick={() => setTab("billing")}
                >
                    <IconCreditCard fill="none" className={`w-[12px] h-[12px] ${tab === 'billing' ? 'text-[#FFFFFF]' : 'text-[#D1DBF9] hover:text-[#FFFFFF]'}`} />
                    <span className={`font-medium text-[14px] ${tab === 'billing' ? 'text-[#FFFFFF]' : 'text-[#AEB9E1] hover:text-[#FFFFFF]'}`}>Billing</span>
                </button>

                <button
                    className={`cursor-pointer w-full px-[10px] h-[42px] rounded-[8px] ${tab === "notifications" ? "bg-[#0A1330]" : "hover:bg-[#0A1330]"} flex items-center gap-[6px]`}
                    onClick={() => setTab("notifications")}
                >
                    <IconNotifications fill="none" className={`w-[12px] h-[12px] ${tab === 'notifications' ? 'text-[#FFFFFF]' : 'text-[#D1DBF9] hover:text-[#FFFFFF]'}`} />
                    <span className={`font-medium text-[14px] ${tab === 'notifications' ? 'text-[#FFFFFF]' : 'text-[#AEB9E1] hover:text-[#FFFFFF]'}`}>Notifications</span>
                </button>
            </div>
        </div>
    );
}
