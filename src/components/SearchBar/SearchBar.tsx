import IconSearch from '../../assets/images/icons/search.svg?react';

interface SearchBarProps {
    titlePlaceholder?: string;
}

export const SearchBar:React.FC<SearchBarProps> = ({ titlePlaceholder = 'Search...'}) => {
    return (
            <div className="flex items-center bg-[#0B1739] justify-between rounded-[4px] border-[0.6px] border-[#343B4F] space-x-[6px] px-3 py-[0.7rem] w-full">
                <IconSearch className='cursor-pointer' width={16} height={16} />
                <input
                    type="text"
                    placeholder={`${titlePlaceholder}`}
                    className='w-full outline-none bg-transparent placeholder-[#AEB9E1] text-[#AEB9E1] text-[12px] font-medium'
                />
            </div>

    )
}