import IconUsers from '../../assets/images/icons/users.svg?react';
import IconMail from '../../assets/images/icons/mail.svg?react';
import IconImage from '../../assets/images/icons/image.svg?react';
import IconPhotoWrapper from '../../assets/images/icons/photoWrapper.svg?react';
import IconPhone from '../../assets/images/icons/phoneUsers.svg?react';
import IconBagUsers from '../../assets/images/icons/bagUsers.svg?react';
import IconMapUsers from '../../assets/images/icons/mapUsers.svg?react';
import IconPencilForm from '../../assets/images/icons/pencilForm.svg?react';
import IconWebsite from '../../assets/images/icons/website.svg?react';
import { useRef, useState } from 'react';

export const PersonalInformation = () => {
    const [image, setImage] = useState<string | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (typeof reader.result === 'string') {
                    setImage(reader.result);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDeleteImage = () => {
        setImage(null);
    };

    const inputRef = useRef<HTMLInputElement | null>(null);

    const handleClick = () => {
        inputRef.current?.click();
    };

    return (
        <>
            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                    <p className="text-[16px] font-medium text-[#FFFFFF]">Personal information</p>
                    <p className="text-[14px] font-medium">
                        Lorem ipsum dolor sit amet consectetur adipiscing.
                    </p>
                </div>

                <div className="bg-[#0B1739] flex flex-col gap-5 py-6 px-8 border-[0.6px] rounded-sm border-[#343B4F]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconUsers fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Full name</span>
                        </label>
                        <input
                            className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                            placeholder="John Carter"
                            type="text"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0 pt-7 border-t-[0.6px] border-[#343B4F]">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconMail fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Email address</span>
                        </label>
                        <input
                            className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                            placeholder="john@dashdark.com"
                            type="email"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-7 border-t-[0.6px] border-[#343B4F]">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconImage fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Photo</span>
                        </label>
                        <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between w-full">

                            <div className="flex flex-col justify-center items-center sm:w-[50px] sm:h-[50px] sm:self-start">
                                {image && (
                                    <>
                                        <img src={image} alt='Preview' width={48} height={48} className="rounded-full" />
                                        <button onClick={handleDeleteImage} className="cursor-pointer outline-none font-medium text-[10px] text-center text-[#AEB9E1]">Delete</button>
                                    </>

                                )}

                            </div>

                            <div className="flex flex-col gap-2 items-center justify-center w-full pt-5 pb-8">
                                <IconPhotoWrapper onClick={handleClick} className="cursor-pointer" />
                                <input type="file" ref={inputRef} accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
                                <p className="font-medium text-[10px] text-center">
                                    <span className="text-[#CB3CFF]">Click to upload</span> or drag and drop <br /> SVG, PNG, JPG or GIF (max. 800 x 400px)
                                </p>
                            </div>
                        </div>

                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0  pt-7 border-t-[0.6px] border-[#343B4F]">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconPencilForm fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Short description</span>
                        </label>
                        <textarea
                            className="w-full text-[12px] p-[1rem] !text-[#AEB9E1] font-medium border-[0.6px] border-[#343B4F] rounded resize-none outline-none"
                            rows={5}
                            placeholder="Write a short bio about you..."
                        ></textarea>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                    <p className="text-[16px] font-medium text-[#FFFFFF]">Basic information</p>
                    <p className="text-[14px] font-medium">
                        Lorem ipsum dolor sit amet consectetur adipiscing.
                    </p>
                </div>

                <div className="bg-[#0B1739] flex flex-col gap-5 py-6 px-8 border-[0.6px] rounded-sm border-[#343B4F]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 gap-2 sm:gap-0">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconPhone fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Phone</span>
                        </label>
                        <input
                            className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                            placeholder="(123) 456 - 7890"
                            type="text"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-7 gap-2 sm:gap-0 border-t-[0.6px] border-[#343B4F]">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconBagUsers fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Position</span>
                        </label>
                        <input
                            className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                            placeholder="CEO & Founder"
                            type="text"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-7 gap-2 sm:gap-0 border-t-[0.6px] border-[#343B4F]">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconMapUsers fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Location</span>
                        </label>
                        <input
                            className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                            placeholder="New York, NY"
                            type="text"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-7 gap-2 sm:gap-0 border-t-[0.6px] border-[#343B4F]">
                        <label className="flex self-start items-center gap-[6px] basis-[52%]">
                            <IconWebsite fill="none" className="w-[12px] h-[12px] text-[#FFFFFF]" />
                            <span className="font-medium text-[12px] text-[#FFFFFF]">Website</span>
                        </label>
                        <input
                            className="w-full py-[11px] px-3 font-medium text-[12px] rounded bg-transparent border-[0.6px] border-[#343B4F] outline-none"
                            placeholder="dashdark.com"
                            type="text"
                        />
                    </div>
                </div>
            </div>

        </>

    )

}