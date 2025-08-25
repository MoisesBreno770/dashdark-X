import { useState } from "react";
import { PersonalInformation } from "../FormsSectionsProfile/PersonalInformation";
import { Team } from "../FormsSectionsProfile/Team";
import { Billing } from "../FormsSectionsProfile/Billing";
import { NavigationForm } from "./NavigationForm";
import { GeneralNotifications } from "../FormsSectionsProfile/GeneralNotifications";

export const ProfileForm = () => {
    const [tab, setTab] = useState<"personal" | "team" | "billing" | "notifications">("personal");

    return (
        <div className="flex flex-col sm:flex-row gap-10 xl:gap-15 min-h-screen pb-[5rem]">
            <NavigationForm tab={tab} setTab={setTab} /> 

            <div className="flex-1 space-y-10 sm:pl-10 sm:pr-15">
                {tab === "personal" && <PersonalInformation />}
                {tab === "team" && <Team />}
                {tab === "billing" && <Billing />}
                {tab === "notifications" && <GeneralNotifications />}
            </div>
        </div>
    );
}
