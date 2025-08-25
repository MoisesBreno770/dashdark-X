import IconIphone14 from '../../assets/images/icons/iphone14.svg?react';
import IconAppleWatchS8 from '../../assets/images/icons/appleWatchS8.svg?react';

export const ProductsList = () => {
    return (
        <div className="p-[2rem] flex flex-col gap-[23px] w-full rounded-[12px] bg-[#0B1739]">
            <p className="font-medium text-[16px] text-[#FFFFFF]">Products</p>
            <div className="flex items-center justify-between">
                <p className="font-medium text-[10px] text-[#FFFFFF]">Products</p>
                <p className="font-medium text-[10px] text-[#FFFFFF]">Price</p>
            </div>

            <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-[15px]">
                        <div className='bg-[#0A1330] flex items-center justify-center w-[40px] h-[40px] rounded-[6px]'>
                            <IconIphone14 />
                        </div>
                        <div>
                            <p className='font-semibold text-[12px] text-[#FFFFFF]'>iPhone 14 Pro Max</p>
                            <p className='font-medium text-[10px]'>524 in stock</p>
                        </div>
                    </div>
                    <p className='font-medium text-[10px] text-[#FFFFFF]'>$ 1,099.00</p>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-[15px]">
                        <div className='bg-[#0A1330] flex items-center justify-center w-[40px] h-[40px] rounded-[6px]'>
                            <IconAppleWatchS8 />
                        </div>
                        <div>
                            <p className='font-semibold text-[12px] text-[#FFFFFF]'>Apple Watch S8</p>
                            <p className='font-medium text-[10px]'>320 in stock</p>
                        </div>
                    </div>
                    <p className='font-medium text-[10px] text-[#FFFFFF]'>$ 799.00</p>
                </div>
            </div>
        </div>
    )
}