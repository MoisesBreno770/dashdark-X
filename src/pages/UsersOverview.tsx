import { AllUsersDXTable } from "../components/UsersOverviewPage/AllUsersDXTable"
import { AnalyticsUserOverview } from "../components/UsersOverviewPage/AnalyticsUsersOverview"
import { Button } from "../components/UsersOverviewPage/Button"
import { SaudationUsersOverview } from "../components/UsersOverviewPage/SaudationUsersOverview"
import { Layout } from "../Layout"

export const UsersOverview = () => {
    return (
        <Layout>
            {({ openSidebar }) => (
                <>
                    <section className="flex xl:items-center items-start flex-col xl:flex-row justify-between gap-5 w-auto sm:w-full">
                        <article className="w-full xl:w-[42%]">
                            <SaudationUsersOverview title="Users" onMenuClick={openSidebar} />
                        </article>
                        
                        <article>
                            <Button />
                        </article>
                    </section>

                    <AnalyticsUserOverview />

                    <section className=" w-full">
                        <article>
                            <AllUsersDXTable />
                        </article>
                    </section>
                </>
            )}
        </Layout>
    )
}