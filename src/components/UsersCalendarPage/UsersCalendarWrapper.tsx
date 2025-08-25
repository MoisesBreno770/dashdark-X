import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export const UsersCalendarWrapper = () => {
    const currentYear = 2021;

    const months = Array.from({ length: 12 }, (_, i) => {
        return new Date(currentYear, i, 1);
    });

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 pt-3 gap-5 xl:gap-0 pr-0 xl:pr-6 bg-[#0B1739] min-h-screen rounded-[5px]">
            {months.map((monthDate, index) => (
                <div
                    key={index}
                    className="pl-[40px] py-4 calendar flex flex-col gap-[16px] h-full"
                >
                    <p className="text-[14px] text-[#FFFFFF] mb-2">
                        {monthDate.toLocaleString('en-US', {
                            month: 'long',
                            year: 'numeric',
                        })}
                    </p>
                    <Calendar
                        locale='en-US'
                        value={monthDate}
                        defaultView="month"
                        view="month"
                        showNavigation={false}
                        tileDisabled={() => true}
                        formatShortWeekday={(locale, date) =>
                            date.toLocaleDateString('en-US', { weekday: 'narrow' })
                        }
                        className="custom-calendar w-full"
                    />
                </div>
            ))}
        </div>
    );
};
