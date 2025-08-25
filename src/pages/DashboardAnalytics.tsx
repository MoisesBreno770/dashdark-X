import { AnalyticsPageDashboard } from "../components/DashboardAnalyticsPage/AnalyticsPageDashboard"
import { ButtonCreate } from "../components/DashboardAnalyticsPage/ButtonCreate"
import { CompletedTasksOverTimeAreaChart } from "../components/DashboardAnalyticsPage/CompletedTasksOverTimeAreaChart"
import { OrderStatusTable } from "../components/DashboardAnalyticsPage/OrderStatusTable"
import { ProductsList } from "../components/DashboardAnalyticsPage/ProductsList"
import { RevenueByCustomerTypeBarChart } from "../components/DashboardAnalyticsPage/RevenueByCustomerTypeBarChart"
import { SaudationDashboardAnalytics } from "../components/DashboardAnalyticsPage/SaudationDashboardAnalytics"
import { TeamProgress } from "../components/DashboardAnalyticsPage/TeamProgress"
import { WebsiteVisitorsPieChart } from "../components/DashboardAnalyticsPage/WebsiteVisitorsPieChart"
import { WebsiteVisitorsRadialBar } from "../components/DashboardAnalyticsPage/WebsiteVisitorsRadialBar"
import { Layout } from "../Layout"

export const DashboardAnalytics = () => {
    return (
        <Layout>
            {({ openSidebar }) => (
                <>
                    <section className="flex xl:items-center items-start flex-col xl:flex-row justify-between gap-5 w-auto sm:w-full">
                        <SaudationDashboardAnalytics onMenuClick={openSidebar} />
                        <ButtonCreate />
                    </section>

                    <AnalyticsPageDashboard />

                    <section className="rounded-[12px] gap-10 xl:gap-5 justify-between xl:justify-start flex flex-col xl:flex-row xl:items-stretch">
                        <article className="w-full xl:w-[35%]">
                            <WebsiteVisitorsRadialBar />
                        </article>

                        <article className="w-full xl:w-[65%]">
                            <RevenueByCustomerTypeBarChart />
                        </article>
                    </section>

                    <section className="flex flex-col xl:flex-row items-start justify-between xl:justify-start xl:items-stretch gap-10 xl:gap-5  w-full">
                        <article className="w-full xl:w-[35.5%]">
                            <ProductsList />

                        </article>

                        <article className="w-full xl:w-[29.5%]">
                            <TeamProgress />
                        </article>

                        <article className="w-full xl:w-[35%]">
                            <WebsiteVisitorsPieChart />
                        </article>
                    </section>

                    <section className="bg-[#0B1739] w-full rounded-[12px]">
                        <article>
                            <CompletedTasksOverTimeAreaChart />
                        </article>
                    </section>

                    <section className="bg-[#0B1739] w-full rounded-[12px]">
                        <article>
                            <OrderStatusTable />
                        </article>
                    </section>
                </>
            )}
        </Layout>
    )
}