import { useState, useEffect } from "react";
import {
  contacts,
  initialMessages,
  type Contact,
  type Message,
  type MessagesByContact
} from "@/data/messagesUsersOverview";
import { ChatList } from "./ChatList";
import { ChatWindow } from "./ChatWindow";
import { ChatHeader } from "./ChatHeader";

export const ChatUI = () => {
  const [selected, setSelected] = useState<Contact | null>(null);
  const [input, setInput] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [messagesByContact, setMessagesByContact] = useState<MessagesByContact>(initialMessages);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [isChatOverlay, setIsChatOverlay] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1280);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (selected) {
      setMessages(messagesByContact[selected.id] || []);
    }
  }, [selected, messagesByContact]);

  const handleSend = () => {
    if ((!input.trim() && !file) || !selected) return;

    const newMessage: Message = {
      id: Date.now(),
      sender: "me",
      type: file
        ? file.type.startsWith("image")
          ? "image"
          : "file"
        : "text",
      ...(file
        ? file.type.startsWith("image")
          ? { image: URL.createObjectURL(file) }
          : { file: file.name }
        : { text: input }),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    const updatedMessages = [...(messagesByContact[selected.id] || []), newMessage];

    setMessagesByContact(prev => ({
      ...prev,
      [selected.id]: updatedMessages
    }));

    setMessages(updatedMessages);
    setInput("");
    setFile(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const autoChat = (contact: Contact) => {
    setSelected(contact);
    setIsChatOverlay(isMobile);
  };

  const closeChatOverlay = () => {
    setIsChatOverlay(false);
    setSelected(null);
  };

  return (
    <div className="flex items-stretch gap-10 h-full">
      <ChatList contacts={contacts} selected={selected} onSelectContact={autoChat} />

      {!isMobile && (
        selected ? (
          <div className="bg-[#0B1739] flex-1 flex-col rounded-[8px] border border-[#343B4F] flex">
            <ChatHeader selected={selected} />
            <ChatWindow
              messages={messages}
              input={input}
              file={file}
              selectedAvatar={selected.avatar}
              onInputChange={setInput}
              onFileChange={setFile}
              onSend={handleSend}
              onKeyDown={handleKeyDown}
            />
          </div>
        ) : (
          <div className="bg-[#0B1739] flex-1 flex items-center justify-center rounded-[8px] border border-[#343B4F]">
            <p className="text-[#AEB9E1] text-[16px]">Open a conversation and interact with other users</p>
          </div>
        )
      )}

      {isChatOverlay && selected && (
        <div className="flex overlay-chat bg-[#0B1739] flex-1 flex-col rounded-[8px] border border-[#343B4F]">
          <ChatHeader selected={selected} isMobile onBackClick={closeChatOverlay} />
          <ChatWindow
            messages={messages}
            input={input}
            file={file}
            selectedAvatar={selected.avatar}
            onInputChange={setInput}
            onFileChange={setFile}
            onSend={handleSend}
            onKeyDown={handleKeyDown}
            mt="mt-[130px]"
            overY="overflow-y-auto"
          />
        </div>
      )}
    </div>
  );
};
