import { SaudationFeatures } from "@/components/FeaturesPage/SaudationFeatures"
import { Layout } from "../Layout"
import { ButtonInfinite } from "@/components/FeaturesPage/ButtonInfinite"
import { KanbanBoardWrapper } from "@/components/FeaturesPage/KanbanBoard/KanbanWrapper"

export const FeaturesBoard = () => {
    
    return (
        <Layout>
            {({ openSidebar }) => (
                <>
                    <section className="flex xl:items-center items-start flex-col xl:flex-row justify-between gap-5 w-auto sm:w-full">
                        <article className="w-full xl:w-[85%]">
                            <SaudationFeatures title="Kanban" onMenuClick={openSidebar} searchBarVisible />
                        </article>

                        <article>
                            <ButtonInfinite large="84px" heightLarge="30px" title="Sort by" iconDown bgColor="#CB3CFF" borderRadius="4px" fontSizeLabel="10px" paddingX="0 16px" gap="4px" />
                        </article>
                    </section>

                    <section className="mt-[20px]">
                        <KanbanBoardWrapper />
                    </section>
                </>
            )}
        </Layout>
    )
}