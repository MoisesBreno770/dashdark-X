import { Avatar, AvatarImage } from "@/components/ui/avatar";
import type { Contact } from "@/data/messagesUsersOverview";
import { cn } from "@/lib/utils";
import { getTimeAgo } from "@/utils/getTimeAgo";

interface ChatListProps {
  contacts: Contact[];
  selected: Contact | null;
  onSelectContact: (contact: Contact) => void;
}

export const ChatList = ({ contacts, selected, onSelectContact }: ChatListProps) => {
  return (
    <div className="w-full xl:w-80 flex flex-col gap-10">
      <div className="flex flex-col gap-1 px-[27.89px]">
        <p className="font-medium text-[14px] text-[#FFFFFF]">Active</p>
        <div className="flex items-center justify-between">
          {contacts.filter(user => user.online).slice(0, 6).map((user, index) => (
            <div key={index} className="relative cursor-pointer" onClick={() => onSelectContact(user)}>
              <img src={user.avatar} alt={user.name} width={32} height={32} />
              <div className="absolute bottom-[3px] right-[2px] w-[6.24px] h-[6.24px] rounded-full bg-[#05C168]"></div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-7">
        <div className="flex items-center gap-[6px] px-[27.89px]">
          <span className="font-medium text-[14px] text-[#FFFFFF]/100">Messages</span>
          <span className="flex items-center justify-center w-[27px] h-[22px] rounded-[2px] font-medium text-[12px] text-[#D1DBF9] bg-[#575DFF]/20 border-[0.6px] border-[#575DFF]/50">{contacts.length}</span>
        </div>

        <div className="flex flex-col gap-10">
          {contacts.slice(0, 5).map((contact) => (
            <div
              key={contact.id}
              onClick={() => onSelectContact(contact)}
              className={cn(
                "flex flex-col gap-[15px] py-[2px] px-[27.89px] rounded-[6px] cursor-pointer transition",
                selected?.id === contact.id && "bg-[#0B1739] py-[29px]"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[10px]">
                  <div className="relative">
                    <Avatar className="w-[32px] h-[32px]">
                      <AvatarImage src={contact.avatar} />
                    </Avatar>
                    {contact.online && (
                      <div className="absolute bottom-[3px] right-[2px] w-[6.24px] h-[6.24px] rounded-full bg-[#05C168]"></div>
                    )}
                  </div>
                  <div>
                    <p className={cn("font-medium text-xs text-[#FFFFFF]", selected?.id === contact.id && "text-[14px]")}>{contact.name}</p>
                    <p className="font-medium text-xs text-[#AEB9E1]">{contact.email}</p>
                  </div>
                </div>
                <p className="font-medium text-xs text-[#AEB9E1] self-start">{getTimeAgo('10:47 AM')}</p>
              </div>
              <p className="font-medium text-xs text-[#7E89AC] w-full">
                Lorem ipsum dolor sit amet consectetur non arcu non mauris quis diam lectus commodo.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
