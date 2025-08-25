import { ProfileForm } from "../components/UsersRegisterPage/ProfileForm"
import { SaudationUsersRegister } from "../components/UsersRegisterPage/SaudationUsersRegister"
import { Layout } from "../Layout"

export const UsersRegister = () => {
    return (
        <Layout>
            {({ openSidebar }) => (
                <>
                    <section className="flex">
                        <article className="w-full">
                            <SaudationUsersRegister title="Add User" onMenuClick={openSidebar} />
                        </article>
                    </section>

                    <section className="mt-[50px]">
                        <ProfileForm />
                    </section>
                </>
            )}
        </Layout>
    )
}