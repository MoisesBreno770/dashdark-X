import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import IconFile from '@/assets/images/icons/file.svg?react';
import IconSmile from '@/assets/images/icons/smile.svg?react'
import IconClip from '@/assets/images/icons/clip.svg?react';
import { cn } from "@/lib/utils";
import { type Message } from "@/data/messagesUsersOverview";
import React from "react";

interface ChatWindowProps {
  messages: Message[];
  input: string;
  file: File | null;
  selectedAvatar: string;
  mt?: string;
  overY?: string;
  onInputChange: (value: string) => void;
  onFileChange: (file: File | null) => void;
  onSend: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  input,
  file,
  mt,
  overY,
  selectedAvatar,
  onInputChange,
  onFileChange,
  onSend,
  onKeyDown,
}) => {
  return (
    <>
      <ScrollArea className={`flex-1 py-[50px] px-[30px] flex-col ${mt} ${overY}`}>
        {messages.map((msg) => {
          const isMe = msg.sender === "me";
          return (
            <div
              key={msg.id}
              className={cn("flex mb-4", isMe ? "justify-end" : "justify-start")}
            >
              <div className="flex w-full xl:w-[40%] gap-[10px]">
                {!isMe && (
                  <div className="relative h-fit self-end">
                    <Avatar className="w-8 h-8 self-end">
                      <AvatarImage src={selectedAvatar} />
                    </Avatar>
                    <div className="absolute bottom-[3px] right-[2px] w-[6.4px] h-[6.4px] rounded-full bg-[#05C168]"></div>
                  </div>
                )}

                <div
                  className={cn(
                    "rounded-[10px] p-3 max-w-full",
                    isMe
                      ? `ml-auto ${msg.type === 'image' ? 'bg-transparent' : 'bg-[#9A91FB]'} text-[#FFFFFF]`
                      : `mr-auto ${msg.type === 'image' ? 'bg-transparent' : 'bg-[#081028]'} text-[#FFFFFF]`
                  )}
                >
                  {msg.type === "text" && (
                    <p className="font-medium text-[12px]">{msg.text}</p>
                  )}

                  {msg.type === "image" && (
                    <img
                      src={msg.image}
                      alt="enviado"
                      className="rounded-[10px] w-full h-auto mt-1"
                    />
                  )}

                  {msg.type === "file" && (
                    <div className="flex items-center gap-2 mt-1">
                      <IconFile />
                      <span className="text-[12px] font-medium text-white">{msg.file}</span>
                    </div>
                  )}

                  <div className="text-xs text-slate-300 mt-1 text-right">
                    {msg.time}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </ScrollArea>

      <Card className="bg-[#081028] rounded-[8px] border-0 p-1">
        <CardContent className="p-3 flex items-center gap-2">
          <Input
            className="bg-[#081028] text-[#FFFFFF] placeholder:text-[#FFFFFF] placeholder:text-[12px] font-medium text-[12px] border-none"
            placeholder="Type a message"
            value={input}
            onKeyDown={onKeyDown}
            onChange={(e) => onInputChange(e.target.value)}
          />

          <label className="cursor-pointer text-slate-400 hover:text-white">
            <IconSmile />
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                if (e.target.files) onFileChange(e.target.files[0]);
              }}
            />
          </label>

          <label className="cursor-pointer text-slate-400 hover:text-white">
            <IconClip />
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                if (e.target.files) onFileChange(e.target.files[0]);
              }}
            />
          </label>

          <Button onClick={onSend} className="cursor-pointer bg-[#CB3CFF] hover:bg-[#CB3CFF] text-[12px] flex items-center justify-center w-[72px] h-[30px] rounded">
            Send now
          </Button>
        </CardContent>
      </Card>
    </>
  );
};
