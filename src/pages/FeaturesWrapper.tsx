import { SaudationFeatures } from "@/components/FeaturesPage/SaudationFeatures"
import { Layout } from "../Layout"
import { ButtonInfinite } from "@/components/FeaturesPage/ButtonInfinite"
import { ChatUI } from "@/components/FeaturesPage/ChatMessage/ChatUi"

export const FeaturesWrapper = () => {
    
    return (
        <Layout>
            {({ openSidebar }) => (
                <>
                    <section className="flex xl:items-center items-start flex-col xl:flex-row justify-between gap-5 w-auto sm:w-full">
                        <article className="w-full">
                            <SaudationFeatures title="Messages" onMenuClick={openSidebar} searchBarVisible />
                        </article>

                        <article>
                            <ButtonInfinite large="137px" heightLarge="30px" title="Write message" bgColor="#CB3CFF" borderRadius="4px" fontSizeLabel="10px" paddingX="0 16px" />
                            {/* <ButtonInfinite large="84px" heightLarge="30px" title="Sort by" iconDown bgColor="#CB3CFF" borderRadius="4px" fontSizeLabel="10px" paddingX="0 16px" gap="4px" /> */}
                            {/* <ButtonInfinite large="159px" heightLarge="42px" title="Monthly" iconDownLarge bgColor="#7F25FB" borderRadius="10px" fontSizeLabel="14px" paddingX="12px 40px" gap="10px" /> */}
                            {/* <ButtonInfinite large="137px" heightLarge="30px" title="Add New Product" bgColor="#CB3CFF" borderRadius="4px" fontSizeLabel="10px" paddingX="0 16px" /> */}
                        </article>
                    </section>

                    <section className="mt-[20px]">
                        <ChatUI />
                    </section>
                </>
            )}
        </Layout>
    )
}