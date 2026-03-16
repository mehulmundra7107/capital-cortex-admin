import AllRequestPage from "./page/AllRequestPage";
import LandingPage from "./page/LandingPage";
import ReportPage from "./page/ReportPage";

export const mainRoute = [
    {
        path: "/",
        component: LandingPage
    },
    {
        path: "/all-report",
        component: AllRequestPage
    },
    {
        path: "/report/:reportId",
        component: ReportPage
    },
]
