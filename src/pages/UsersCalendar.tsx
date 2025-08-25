import { SaudationFeatures } from "@/components/FeaturesPage/SaudationFeatures";
import { Layout } from "../Layout";
import { ButtonInfinite } from "@/components/FeaturesPage/ButtonInfinite";
import { UsersCalendarWrapper } from "@/components/UsersCalendarPage/UsersCalendarWrapper";
import { UsersCalendarControls } from "@/components/UsersCalendarPage/UsersCalendarControls";

export const UsersCalendar = () => {

    return (
        <Layout>
            {({ openSidebar }) => (
                <>
                    <section className="flex xl:items-center items-start flex-col xl:flex-row justify-between gap-5 w-auto sm:w-full">
                        <article className="w-full xl:w-[85%]">
                            <SaudationFeatures title="Calendar" onMenuClick={openSidebar} searchBarVisible={false} />
                        </article>

                        <article>
                            <ButtonInfinite large="159px" heightLarge="42px" title="Monthly" iconDownLarge bgColor="#7F25FB" borderRadius="10px" fontSizeLabel="14px" paddingX="12px 40px" gap="10px" />
                        </article>
                    </section>

                    <section className="mt-[20px] flex flex-col xl:flex-row xl:items-streetch justify-between gap-10">
                        <article className="w-[100%] xl:w-[26%]">
                            <UsersCalendarControls />
                        </article>

                        <article className="w-[100%] xl:w-[74%]">
                            <UsersCalendarWrapper />
                        </article>
                    </section>
                </>
            )}
        </Layout>
    )
}