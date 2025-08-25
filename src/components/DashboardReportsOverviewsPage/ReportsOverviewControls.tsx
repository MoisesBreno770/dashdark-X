import { DateRangePicker } from "./DateRangePicker"

export const ReportsOverviewControls = () => {
    return (
        <article className="flex items-center justify-between w-auto sm:w-full xl:w-[70%] gap-5">
            <div className="flex flex-col gap-1">
                <p className="text-[24px] font-semibold text-[#FFFFFF]">Reports Overview</p>
                <DateRangePicker />
            </div>
        </article>
    )
}