import { Button } from "./Button"
import { DayPickerCalendar } from "./DayPickerCalendar"
import { SearchBarUsers } from "./SearchBarUsers"

export const UsersCalendarControls = () => {

    return (
        <div className="w-full h-full flex flex-col gap-7 bg-[#0B1739] p-[1.7rem] rounded-[5px]">
            <Button title="Create Schedule" />

            <div className="border border-[#F1F4FA] rounded-[7px]">
                <DayPickerCalendar />
            </div>

            <div className="flex flex-col gap-5">
                <p className="font-medium text-[16px] text-[#FFFFFF]">People</p>
                <SearchBarUsers />
            </div>

            <div className="p-[2px] mt-auto rounded-[12px] bg-gradient-to-r from-[#CB3CFF] via-[#A829FE] to-[#7F25FB] w-full">
                <button
                    className="w-full cursor-pointer h-[42px] flex items-center justify-center rounded-[10px] bg-[#0B1739] text-white text-[14px]">
                    <span
                        className="text-transparent"
                        style={{
                            background: 'linear-gradient(to right, #CB3CFF 20%, #7F25FB 68%)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            fontFamily: 'DM Sans, sans-serif'
                        }}>
                        My Schedule
                    </span>
                </button>
            </div>

        </div>
    );
}