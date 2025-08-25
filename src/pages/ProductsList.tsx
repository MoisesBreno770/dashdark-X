import { Layout } from "../Layout"
import { ButtonInfinite } from "@/components/FeaturesPage/ButtonInfinite"
import { AllProductsListTable } from "@/components/ProductsListPage/AllProductsTable"
import { SaudationProductsList } from "@/components/ProductsListPage/SaudationProductsList"

export const ProductsList = () => {
    
    return (
        <Layout>
            {({ openSidebar }) => (
                <>
                    <section className="flex xl:items-center items-start flex-col xl:flex-row justify-between gap-5 w-auto sm:w-full">
                        <article className="w-full">
                            <SaudationProductsList onMenuClick={openSidebar} title="Products List" titlePlaceholder="Search for products..." searchBarVisible={true}/>
                        </article>

                        <article>
                            <ButtonInfinite large="137px" heightLarge="30px" title="Add New Product" bgColor="#CB3CFF" borderRadius="4px" fontSizeLabel="10px" paddingX="0 16px" />
                        </article>
                    </section>

                    <section className="mt-[20px]">
                        <AllProductsListTable />
                    </section>
                </>
            )}
        </Layout>
    )
}