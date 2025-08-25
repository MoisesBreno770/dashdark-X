import { AnalyticsDashboard } from "../components/DashboardReportsOverviewsPage/AnalyticsDashboard"
import { ButtonsControl } from "../components/DashboardReportsOverviewsPage/ButtonsControl"
import { RecentOrdersTable } from "../components/DashboardReportsOverviewsPage/RecentOrdersTable"
import { ReportsOverviewControls } from "../components/DashboardReportsOverviewsPage/ReportsOverviewControls"
import { SaudationDashboard } from "../components/DashboardReportsOverviewsPage/SaudationDashboard"
import { TotalProfitBarChart } from "../components/DashboardReportsOverviewsPage/TotalProfitBarChart"
import { TotalRevenueAreaChart } from "../components/DashboardReportsOverviewsPage/TotalRevenueAreaChart"
import { TotalSessionsLineChart } from "../components/DashboardReportsOverviewsPage/TotalSessionsLineChart"
import { UsersByCountry } from "../components/DashboardReportsOverviewsPage/UsersByCountry"
import { UsersByDevicePieChart } from "../components/DashboardReportsOverviewsPage/UsersByDevicePieChart"
import { WorldMap } from "../components/DashboardReportsOverviewsPage/WorldMap"
import { Layout } from "../Layout"

export const DashboardReportsOverview = () => {
    return (
        <Layout>
            {({ openSidebar }) => (
                <>
                    <section className="flex xl:items-center items-start flex-col xl:flex-row justify-between gap-5 w-auto sm:w-full">
                        <SaudationDashboard onMenuClick={openSidebar} />
                        <ButtonsControl />
                    </section>

                    <AnalyticsDashboard />

                    <section className="rounded-[12px] gap-10 xl:gap-0 justify-between xl:justify-start flex flex-col xl:flex-row xl:items-stretch">
                        <article className="w-full xl:w-[65%]">
                            <TotalRevenueAreaChart />
                        </article>

                        <article className="xl:w-[35%] w-full flex flex-col gap-10 xl:gap-0">
                            <TotalProfitBarChart />
                            <TotalSessionsLineChart />
                        </article>
                    </section>

                    <section className="flex xl:items-center items-start flex-col xl:flex-row justify-between gap-5 w-auto sm:w-full">
                        <ReportsOverviewControls />
                        <ButtonsControl />
                    </section>

                    <section className="flex flex-col xl:flex-row items-start xl:items-stretch justify-between gap-5">
                        <article className="xl:w-[50%] w-full">
                            <UsersByDevicePieChart />
                        </article>

                        <article className="xl:w-[50%] w-full">
                            <RecentOrdersTable />
                        </article>
                    </section>

                    <section className="bg-[#0B1739] flex  flex-col xl:flex-row items-start xl:items-stretch justify-between gap-10 xl:gap-5 rounded-[12px]">
                        <article className="w-full xl:w-[33%]">
                            <UsersByCountry />
                        </article>

                        <article className="w-full xl:w-[67%]">
                            <WorldMap />
                        </article>
                    </section>
                </>
            )}

        </Layout>
    )
}